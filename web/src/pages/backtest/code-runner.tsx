import { injectTestingCode } from "@/utils/backtest-template";
import { executeTsCode } from "@/utils/execute-code";
import { Loader, Search } from "lucide-react";
import { useState, type FormEvent } from "react";

interface CodeRunnerParams {
    code: string;
}

export interface StockHistoricalData {
    closings: number[];
    openings: number[];
    highs: number[];
    lows: number[];
    volumes: number[];
    date: Date[];
}

export default function CodeRunner({ code }: CodeRunnerParams) {
    const [historicalData, setHistoricalData] = useState<Map<string, StockHistoricalData>>(new Map())
    const [running, setRunning] = useState(false);
    const [output, setOutput] = useState<string[]>([]);
    const [symbolInput, setSymbolInput] = useState("");
    const [date, setDate] = useState(() => {
        const enddate = new Date();
        const startdate = new Date();
        startdate.setMonth(startdate.getMonth() - 15); // start from 15 months before
        enddate.setMonth(enddate.getMonth() - 1); // till last month

        return { startdate, enddate };
    });

    const handleNewSymbol = async (event: FormEvent) => {
        event.preventDefault();
        setRunning(true);

        try {
            const unique_key = `${symbolInput}#${date.startdate.toISOString().split("T")[0]}#${date.enddate.toISOString().split("T")[0]}`;
            let stockHistoricalData = historicalData.get(unique_key);

            // if data not present then fetch it
            if (!stockHistoricalData)
                await fetch(`${import.meta.env.VITE_REST_API}/historical-data?symbol=${symbolInput}&startdate=${date.startdate.toISOString()}&enddate=${date.enddate.toISOString()}`)
                    .then((res) => res.json())
                    .then((res) => {
                        if (!("historicalData" in res)) throw new Error("something went wrong");
                        
                        const fixedData = (res.historicalData as any[])
                            .map((d) => ({ ...d, date: new Date(d.date) }))
                            .filter((d) => !isNaN(d.date.getTime()));

                        const stockData: StockHistoricalData = {
                            openings: fixedData.map(dt => dt.open),
                            closings: fixedData.map(dt => dt.close),
                            highs: fixedData.map(dt => dt.high),
                            lows: fixedData.map(dt => dt.low),
                            volumes: fixedData.map(dt => dt.volume),
                            date: fixedData.map(dt => dt.date),
                        };

                        setHistoricalData((prev) => {
                            const newMap = new Map(prev);
                            newMap.set(unique_key, stockData);

                            return newMap;
                        })
                        
                        stockHistoricalData = stockData;
                    });

            const updatedCode = injectTestingCode(code, stockHistoricalData!);
            const { data } = await executeTsCode(updatedCode, 20 * 1000);

            if (data.type === "result") setOutput(data.logs);
            console.log(data);
        } catch (e) {
            alert((e as Error).message);
        } finally {
            setRunning(false);
        }
    };

    return (
        <div className="h-auto min-w-dvw lg:min-w-sm p-3 md:p-6 flex flex-col gap-5">
            {/* stock options */}
            <form onSubmit={handleNewSymbol} className="gap-1 lg:gap-2 flex flex-col">
                <div className="relative bg-light-white border-1 lg:border-2 border-background-dark text-dark-green uppercase flex gap-1 lg:gap-2 justify-start items-center py-2.5 px-4 w-full text-xl outline-none shadow-[4px_4px_0px_#00000020] focus-within:border-background-dark focus-within:shadow-[0_0_0_2px_#588157]">
                    <label className="block text-xl text-dark-green">SYMBOL:</label>
                    <input
                        className="outline-none uppercase flex-1"
                        minLength={1}
                        maxLength={100}
                        required
                        value={symbolInput}
                        onChange={(e) => setSymbolInput(e.target.value)}
                        placeholder="TATAPOWER.BO"
                        type="text"
                    />
                    <button
                        type="submit"
                        className="absolute right-0 top-0 h-full aspect-square flex justify-center items-center hover:animate-pulse cursor-pointer"
                    >
                        <Search className="text-dark-green size-5" />
                    </button>
                </div>
                <div className="relative bg-light-white border-1 lg:border-2 border-background-dark text-dark-green uppercase flex gap-4 justify-start items-center py-2.5 px-4 w-full text-xl outline-none shadow-[4px_4px_0px_#00000020] focus-within:border-background-dark focus-within:shadow-[0_0_0_2px_#588157]">
                    <div className="flex flex-col flex-1">
                        <label className="text-xl text-dark-green mb-1">START DATE:</label>
                        <input
                            type="date"
                            className="outline-none px-2 py-1 uppercase text-dark-green border border-gray-300 rounded"
                            value={date.startdate.toISOString().split("T")[0]}
                            onChange={(e) => setDate((d) => ({ ...d, startdate: new Date(e.target.value) }))}
                        />
                    </div>

                    <div className="flex flex-col flex-1">
                        <label className="text-xl text-dark-green mb-1">END DATE:</label>
                        <input
                            type="date"
                            className="outline-none px-2 py-1 uppercase text-dark-green border border-gray-300 rounded"
                            value={date.enddate.toISOString().split("T")[0]}
                            onChange={(e) => setDate((d) => ({ ...d, enddate: new Date(e.target.value) }))}
                        />
                    </div>
                </div>

                <div className="mt-4 w-full">
                    <button
                        className="w-full min-h-10 flex justify-center items-center bg-retro-green text-dark-green border-1 border-background-dark p-1 text-xl uppercase cursor-pointer shadow-retro-hover transition-all duration-100 ease-in-out hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-retro active:translate-x-[4px] active:translate-y-[4px] active:shadow-[0px_0px_0px_#00000040]"
                        type="submit"
                        disabled={running}
                    >
                        {running ? <Loader className="size-5 animate-spin" /> : "backtest"}
                    </button>
                </div>
            </form>

            {/* code output/results */}
            <div className="relative bg-light-white border-1 flex-1 flex flex-col overflow-scroll lg:border-2 border-background-dark text-dark-green justify-start items-start w-full text-xs shadow-[4px_4px_0px_#00000020]">
                <div className="absolute flex flex-col top-0 left-0 py-2.5 px-4">
                    {output.map((line, idx) => (
                        <span key={idx}>{line}</span>
                    ))}
                </div>
            </div>
        </div>
    );
}
