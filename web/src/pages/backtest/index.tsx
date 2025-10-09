import CodeEditorForDesktop from "@/components/editor/desktop";
import Header from "@/components/header";
import { BACKTEST_MOMENTUM_TEMPLATE } from "@/utils/backtest-template";
import { useState } from "react";
import HorizontalScroll from "@/components/horizontal-scroll";
import CodeRunner from "@/pages/backtest/code-runner";

export default function BackTest() {
    const [code, setCode] = useState(BACKTEST_MOMENTUM_TEMPLATE);

    return (
        <div className="flex flex-col relative w-full text-text-light font-display">
            {/* header */}
            <Header />

            {/* main body */}
            <main className="flex-1 flex flex-col w-full h-full overflow-y-hidden">
                <HorizontalScroll
                    hideAt="lg"
                    items={[
                        <CodeEditorForDesktop language="typescript" value={code} onChange={setCode} />,
                        <CodeRunner code={code} />,
                    ]}
                    names={["editor", "code runner"]}
                />
            </main>
        </div>
    );
}
