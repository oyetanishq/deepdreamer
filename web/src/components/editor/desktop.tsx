import MonacoEditor, { type OnMount } from "@monaco-editor/react";

interface Params {
    value: string;
    onChange: (v: string) => void;
    language: string;
}

export default function CodeEditorForDesktop({ value, onChange, language }: Params) {
    const handleEditorMount: OnMount = (_, monaco) => {
        const INDICATORTS_TYPING_PATH = "inmemory://model/typedefs/indicatorts.d.ts";

        // Set compiler options to map the "indicatorts" module name to our in-memory file
        monaco.languages.typescript.typescriptDefaults.setCompilerOptions({
            target: monaco.languages.typescript.ScriptTarget.ESNext,
            moduleResolution: monaco.languages.typescript.ModuleResolutionKind.NodeJs,
            paths: {
                indicatorts: [INDICATORTS_TYPING_PATH],
            },
            allowNonTsExtensions: true,
        });

        fetch("/indicatorts.bundle.d.ts") // indicatorts types bundle is locally compiled to public/
            .then((res) => res.text())
            .then((dts) => {
                monaco.languages.typescript.typescriptDefaults.addExtraLib(dts, INDICATORTS_TYPING_PATH);
                console.log("indicatorts typings loaded and mapped successfully! ✅");
            })
            .catch(console.error); // Add error handling for the fetch request
    };

    return (
        <MonacoEditor
            path={`file:///main.${language === "typescript" ? "ts" : "js"}`}
            language={language}
            height="100%"
            width="100%"
            value={value}
            onChange={(val) => val && onChange(val)}
            options={{
                minimap: { enabled: false },
                scrollBeyondLastLine: true,
                fontSize: 12,
            }}
            onMount={handleEditorMount}
            wrapperProps={{ className: "h-auto! min-w-dvw lg:min-w-0 w-full" }}
        />
    );
}
