import { Loader } from "lucide-react";
import { useState, type FormEvent } from "react";

export interface MakeTradeParams {
    symbol: string;
}

export default function MakeTrade({ symbol }: MakeTradeParams) {
    const [loading, setLoading] = useState(false);
    const [orderType, setOrderType] = useState<"ims" | "regular">("regular");
    const [orderAction, setOrderAction] = useState<"buy" | "sell">("buy");
    const [quantity, setQuantity] = useState(0);

    const handleTrade = async (event: FormEvent) => {
        event.preventDefault();

        try {
            setLoading(true);
        } catch (err) {
            alert((err as Error).message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleTrade} className="w-full relative py-2.5 gap-2.5 flex flex-col bg-light-white border-1 lg:border-2 border-background-dark text-dark-green uppercase shadow-[4px_4px_0px_#00000020]">
            <div className="flex gap-2 justify-start items-center px-4 w-full">
                <label className="text-xl text-dark-green max-w-24 w-full py-1">ACTION:</label>
                <div className="flex border p-1 flex-1 h-full bg-retro-green rounded">
                    <div
                        onClick={() => setOrderAction("buy")}
                        className={`h-full w-1/2 flex justify-center items-center uppercase cursor-pointer duration-300 hover:animate-pulse ${orderAction === "buy" && "rounded border-retro-green border bg-background-dark text-light-white"}`}
                    >
                        buy
                    </div>
                    <div
                        onClick={() => setOrderAction("sell")}
                        className={`h-full w-1/2 flex justify-center items-center uppercase cursor-pointer duration-300 hover:animate-pulse ${orderAction === "sell" && "rounded border-retro-green border bg-background-dark text-light-white"}`}
                    >
                        sell
                    </div>
                </div>
            </div>

            <div className="flex gap-2 justify-start items-center px-4 w-full">
                <label className="text-xl text-dark-green max-w-24 w-full py-1">QUANTITY:</label>
                <input type="number" min={1} value={quantity} onChange={(e) => setQuantity(Number(e.target.value))} className="flex-1 outline-none px-2 py-1 uppercase text-dark-green border border-gray-300 rounded" placeholder="Enter quantity" />
            </div>

            <div className="flex gap-2 justify-start items-center px-4 w-full">
                <label className="text-xl text-dark-green max-w-24 w-full py-1">ORDER TYPE:</label>
                <div className="flex border p-1 flex-1 h-full bg-retro-green rounded">
                    <div
                        onClick={() => setOrderType("regular")}
                        className={`h-full w-1/2 flex justify-center items-center uppercase cursor-pointer duration-300 hover:animate-pulse ${orderType === "regular" && "rounded border-retro-green border bg-background-dark text-light-white"}`}
                    >
                        regular
                    </div>
                    <div onClick={() => setOrderType("ims")} className={`h-full w-1/2 flex justify-center items-center uppercase cursor-pointer duration-300 hover:animate-pulse ${orderType === "ims" && "rounded border-retro-green border bg-background-dark text-light-white"}`}>
                        ims
                    </div>
                </div>
            </div>

            <div className="px-4 py-2 pr-5 w-full">
                <button
                    className="w-full flex justify-center items-center bg-retro-green text-dark-green border-1 border-background-dark p-1 text-xl uppercase cursor-pointer shadow-retro-hover transition-all duration-100 ease-in-out hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-retro active:translate-x-[4px] active:translate-y-[4px] active:shadow-[0px_0px_0px_#00000040]"
                    type="submit"
                >
                    {loading ? <Loader className="size-5 animate-spin" /> : "Execute order"}
                </button>
            </div>
        </form>
    );
}
