import esbuild from "esbuild-wasm";
import type { Plugin, OnResolveArgs, OnLoadArgs, OnLoadResult } from "esbuild-wasm";
import { ModuleKind, ScriptTarget, transpileModule } from "typescript";

declare global {
    interface Window {
        _esbuildInitialized?: boolean;
    }
}

type CodeExecutionResult =
    | {
          type: "error" | "timeout";
          message: string;
      }
    | {
          type: "result";
          logs: string[];
      };

export const unpkgPlugin = (): Plugin => {
    return {
        name: "unpkg-plugin",
        setup(build) {
            const fetchCache: Record<string, OnLoadResult> = {};

            // Resolve paths
            build.onResolve({ filter: /.*/ }, async (args: OnResolveArgs) => {
                // entry point (user file)
                if (args.path === "index.ts" || args.path === "index.js") return { path: args.path, namespace: "a" };

                // relative imports
                if (args.path.startsWith("./") || args.path.startsWith("../") || args.path.startsWith("/")) {
                    const resolved = new URL(args.path, "https://unpkg.com" + args.resolveDir + "/").toString();
                    return { path: resolved, namespace: "a" };
                }

                // bare imports -> unpkg
                const pkgUrl = `https://unpkg.com/${args.path}`;
                return { path: pkgUrl, namespace: "a" };
            });

            // Load files
            build.onLoad({ filter: /.*/, namespace: "a" }, async (args: OnLoadArgs) => {
                const url = args.path;
                if (fetchCache[url]) return fetchCache[url];

                const res = await fetch(url);
                if (!res.ok) throw new Error(`Failed to fetch ${url}: ${res.status}`);
                const text = await res.text();

                const loader: "ts" | "js" = url.endsWith(".ts") ? "ts" : url.endsWith(".js") || url.endsWith(".mjs") ? "js" : "js";

                const result: OnLoadResult = { contents: text, loader };
                fetchCache[url] = result;
                return result;
            });
        },
    };
};

export const executeTsCode = async (code: string, timeout: number = 5000): Promise<MessageEvent<CodeExecutionResult>> => {
    if (!window._esbuildInitialized) await esbuild.initialize({ worker: true, wasmURL: "https://unpkg.com/esbuild-wasm/esbuild.wasm" }).then(() => (window._esbuildInitialized = true));

    const transpiled = transpileModule(code, { compilerOptions: { target: ScriptTarget.ES2020, module: ModuleKind.ESNext } }).outputText;
    const buildResult = await esbuild.build({
        stdin: {
            contents: transpiled,
            resolveDir: "/", // base path for relative imports
            sourcefile: "index.js",
        },
        bundle: true,
        format: "esm", // produce ESM so we can run in module worker
        platform: "browser",
        sourcemap: false,
        minify: false,
        plugins: [unpkgPlugin()],
        write: false,
    });
    const buildCode = buildResult.outputFiles[0].text;

    const workerCode = `
        const allowedGlobals = {}; // empty -> no access to window/document

        self.onmessage = async (ev) => {
            const code = ev.data;
            const logs = [];
            const postResult = (v) => self.postMessage({ type: 'result', logs });

            try {
                // prevent dangerous globals by using 'with'
                const sandbox = Object.create(allowedGlobals);
                sandbox.console = {
                    log: (...args) => logs.push(args.join(' '))
                };

                const wrappedCode = \`"use strict"; return (async () => { \${code} })();\`;
                const fn = new Function('with(this) { ' + wrappedCode + ' }').bind(sandbox);
                const result = await fn();

                postResult(result);
            } catch(e) {
                self.postMessage({ type: 'error', message: String(e) });
            }
        };
    `;

    const workerBlob = new Blob([workerCode], { type: "text/javascript" });
    const worker = new Worker(URL.createObjectURL(workerBlob));

    return new Promise((resolve) => {
        const timer = setTimeout(() => {
            worker.terminate();
            resolve(
                new MessageEvent<CodeExecutionResult>("message", {
                    data: { type: "timeout", message: "Execution timed out" },
                })
            );
        }, timeout);

        worker.onmessage = (ev: MessageEvent<CodeExecutionResult>) => {
            clearTimeout(timer);
            worker.terminate();
            resolve(ev);
        };

        worker.postMessage(buildCode);
    });
};
