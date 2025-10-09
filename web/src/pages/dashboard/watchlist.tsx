import { useAuthStore } from "@/store/user";
import { ListPlus, Loader, PackagePlus, Trash2 } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { useWatchlistStore } from "@/store/watchlist";

export default function WatchList() {
    const { token } = useAuthStore();
    const { watchlist, fetchWatchlist, updateWatchlist, isFetching, isUpdating } = useWatchlistStore();
    const [activeList, setActiveList] = useState(0);

    const [symbol, setSymbol] = useState("");

    useEffect(() => {
        fetchWatchlist(token!);
    }, []);

    useEffect(() => {
        const interval = setInterval(() => {
            fetchWatchlist(token!);
        }, 20 * 1000); // update every 20 sec

        return () => clearInterval(interval);
    }, [watchlist]);

    const newList = async () => await updateWatchlist(token!, [...watchlist, []]);
    const deleteActiveWatchlist = async () =>
        await updateWatchlist(
            token!,
            watchlist.filter((_, idx) => idx != activeList)
        );

    const handleAddStockForm = async (event: FormEvent) => {
        event.preventDefault();

        if (symbol.length === 0) return alert("enter any stock symbol");

        watchlist[activeList].push({ symbol: symbol.toUpperCase() });
        await updateWatchlist(token!, watchlist);
        await fetchWatchlist(token!);
    };

    const deleteStock = async (index: number) =>
        await updateWatchlist(
            token!,
            watchlist.map((row, rowIndex) => row.filter((_, colIndex) => !(rowIndex === activeList && colIndex === index)))
        );

    return (
        <div className="h-auto flex flex-col min-w-dvw md:min-w-0 md:max-w-xs lg:max-w-md p-3 relative border-t md:border-t-0 md:border-r">
            {isFetching && (
                <div className="absolute top-0 left-0 bottom-0 right-0 flex justify-center items-center gap-2 z-50 backdrop-blur-xs">
                    <Loader className="size-4 animate-spin" />
                    <span className="animate-pulse">loading watchlist...</span>
                </div>
            )}

            {/* search bar */}
            <form
                onSubmit={handleAddStockForm}
                className="relative bg-light-white border-1 border-background-dark text-dark-green uppercase flex gap-1 lg:gap-2 justify-start items-center py-2.5 px-4 w-full text-xl outline-none shadow-[4px_4px_0px_#00000020] focus-within:border-background-dark focus-within:shadow-[0_0_0_2px_#588157]"
            >
                <label className="block text-xl text-dark-green">SYMBOL:</label>
                <input className="outline-none uppercase flex-1" minLength={1} maxLength={100} value={symbol} onChange={(e) => setSymbol(e.target.value)} placeholder="TATAPOWER.BO" type="text" />
                <button type="submit" className="absolute right-0 top-0 h-full aspect-square flex justify-center items-center hover:animate-pulse cursor-pointer">
                    <ListPlus className="text-dark-green size-5" />
                </button>
            </form>

            {/* watchlist */}
            <div className="flex-1 flex flex-col w-full py-3">
                <div className="w-full flex justify-between items-center px-2">
                    <span className="opacity-80 text-sm">watchlist {activeList + 1}</span>
                    <button className="hover:animate-pulse cursor-pointer" onClick={deleteActiveWatchlist} disabled={isUpdating}>
                        <Trash2 className="opacity-80 size-3" />
                    </button>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full table-auto">
                        <thead>
                            <tr className="flex border-b-2 border-background-dark uppercase text-dark-green">
                                <th className="flex-1 py-2 px-2">SYMBOL</th>
                                <th className="w-28 py-2 px-2 text-right">CHANGE</th>
                                <th className="w-28 py-2 px-2 text-right">CHANGE %</th>
                                <th className="w-28 py-2 px-2 text-right">LTP</th>
                                <th className="w-28 py-2 px-2 text-right">ACTIONS</th>
                            </tr>
                        </thead>
                        <tbody>
                            {watchlist.length > activeList &&
                                watchlist[activeList].map(
                                    (stock, index) =>
                                        stock.regularMarketPrice !== undefined && (
                                            <tr className="flex items-center border-b border-background-dark hover:bg-gray-100 transition-colors" key={`list:stocks:${stock.symbol}:${index}`}>
                                                <td className={`flex-1 py-2 px-2 font-semibold ${stock.regularMarketChangePercent! < 0 ? "text-red-800" : "text-green-800"}`}>{stock.symbol}</td>
                                                <td className="w-28 py-2 px-2 text-right">{stock.regularMarketChange?.toFixed(2)}</td>
                                                <td className="w-28 py-2 px-2 text-right">{stock.regularMarketChangePercent?.toFixed(2)}%</td>
                                                <td className={`w-28 py-2 px-2 text-right font-bold ${stock.regularMarketChangePercent! < 0 ? "text-red-800" : "text-green-800"}`}>{stock.regularMarketPrice?.toFixed(2)}</td>
                                                <td className="w-28 py-2 px-2 text-right">
                                                    <button className="hover:animate-pulse cursor-pointer" onClick={async () => await deleteStock(index)} disabled={isUpdating}>
                                                        <Trash2 className="opacity-80 size-3" />
                                                    </button>
                                                </td>
                                            </tr>
                                        )
                                )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* watchlist pagination */}
            <div className="w-full border-t border-light-green flex justify-between">
                <div className="w-full flex">
                    {watchlist.map((_, index) => (
                        <div key={`list:index:${index}`} onClick={() => setActiveList(index)} className={`h-8 w-10 flex justify-center items-center text-xl cursor-pointer hover:animate-pulse duration-300 ${index === activeList && "border-t-4 border-orange-600"}`}>
                            {index + 1}
                        </div>
                    ))}
                </div>
                <button className="h-8 w-10 flex justify-center items-center cursor-pointer group" onClick={newList} disabled={isUpdating}>
                    <PackagePlus className="size-4 group-hover:animate-pulse" />
                </button>
            </div>
        </div>
    );
}
