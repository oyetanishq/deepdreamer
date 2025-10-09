import Header from "@/components/header";
import StockGraph from "@/pages/trade/stock-graph";
import { Search } from "lucide-react";
import { useState, type FormEvent } from "react";
import MakeTrade from "./make-trade";
import Positions from "./positions";
import HorizontalScroll from "@/components/horizontal-scroll";

export default function Trade() {
    const [symbol, setSymbol] = useState("tatapower.ns");
    const [symbolInput, setSymbolInput] = useState("tatapower.ns");
    const [date, setDate] = useState(() => {
        const enddate = new Date();
        const startdate = new Date();
        startdate.setMonth(startdate.getMonth() - 15); // last 15 months

        return { startdate, enddate };
    });

    const handleNewSymbol = (event: FormEvent) => {
        event.preventDefault();
        setSymbol(symbolInput);
    };

    return (
        <div className="flex flex-1 flex-col relative w-full text-text-light font-display">
            {/* header */}
            <Header />

            {/* main body */}
            <main className="flex flex-1 w-full flex-col lg:flex-row">
                <HorizontalScroll
                    items={[
                        /* left side & stock graph */
                        <div className="flex h-auto min-w-dvw lg:min-w-0 border-b lg:border-b-0 lg:border-r-2 w-full p-1 lg:p-2">
                            <StockGraph symbol={symbol} enddate={date.enddate} startdate={date.startdate} />
                        </div>,

                        /* right side & symbol change options, and trade */
                        <div className="flex h-auto min-w-dvw lg:min-w-0 flex-col gap-1 lg:gap-2 lg:h-auto w-full lg:max-w-md p-1 lg:p-2">
                            {/* stock graph options */}
                            <form onSubmit={handleNewSymbol} className="gap-1 lg:gap-2 flex flex-col">
                                <div className="relative bg-light-white border-1 lg:border-2 border-background-dark text-dark-green uppercase flex gap-1 lg:gap-2 justify-start items-center py-2.5 px-4 w-full text-xl outline-none shadow-[4px_4px_0px_#00000020] focus-within:border-background-dark focus-within:shadow-[0_0_0_2px_#588157]">
                                    <label className="block text-xl text-dark-green">SYMBOL:</label>
                                    <input className="outline-none uppercase flex-1" minLength={1} maxLength={100} value={symbolInput} onChange={(e) => setSymbolInput(e.target.value)} placeholder="TATAPOWER.BO" type="text" />
                                    <button type="submit" className="absolute right-0 top-0 h-full aspect-square flex justify-center items-center hover:animate-pulse cursor-pointer">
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
                            </form>

                            {/* trade options */}
                            <MakeTrade symbol={symbol} />

                            {/* current trade positions */}
                            <Positions />
                        </div>,
                    ]}
                    names={["graph", "trade"]}
                    hideAt="lg"
                />
            </main>
        </div>
    );
}
