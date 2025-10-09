import { useTradeStore } from "@/store/trade";
import { useAuthStore } from "@/store/user";
import { aggregateHoldings, calculateMetrics, calculateTotalPnL } from "@/utils/trade-metrics";
import { useEffect } from "react";

export default function Profile() {
    const { token, user } = useAuthStore();
    const { positions, balance, fetchPositions, isFetching } = useTradeStore();

    useEffect(() => {
        fetchPositions(token!);
    }, []);

    useEffect(() => {
        const interval = setInterval(() => {
            fetchPositions(token!);
        }, 20 * 1000); // update every 20 sec

        return () => clearInterval(interval);
    }, [positions]);

    if (!user) return;

    const holdings = aggregateHoldings(positions);
    holdings.forEach((h) => {
        const { pnl } = calculateMetrics(h);
        h.pnl = pnl;
        h.currentPrice = h.currentPrice ?? h.price;
    });

    const totalPnL = calculateTotalPnL(holdings);
    const totalPnLColor = totalPnL >= 0 ? "text-green-600" : "text-red-600";

    return (
        <div className="md:h-auto min-w-dvw md:min-w-0 w-full flex flex-col gap-4 p-3 md:p-6 uppercase text-dark-green">
            <div>
                <div className="text-2xl font-bold">{user.fullName}</div>
                <div className="text-sm font-light text-background-dark/70 lowercase pl-5">{user.email}</div>
            </div>

            <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 bg-light-white border-1 border-background-dark shadow-[2px_2px_0px_#00000020] p-4">
                    <div className="text-sm">BALANCE</div>
                    <div className="text-xl font-bold flex">₹&ensp;{balance.toFixed(2)}</div>
                </div>

                <div className={`flex-1 bg-light-white border-1 border-background-dark shadow-[2px_2px_0px_#00000020] p-4 ${totalPnLColor}`}>
                    <div className="text-sm">PROFIT / LOSS</div>
                    <div className="text-xl font-bold">₹&ensp;{totalPnL.toFixed(2)}</div>
                </div>
            </div>

            <div className="w-full relative py-4 px-6 flex flex-col gap-4 bg-light-white border-1 border-background-dark text-dark-green uppercase shadow-[4px_4px_0px_#00000020]">
                <div className="text-xl font-bold mb-2">All Holdings</div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b-2 border-background-dark">
                                <th className="py-2 px-4 truncate">Symbol</th>
                                <th className="py-2 px-4 truncate">Type</th>
                                <th className="py-2 px-4 truncate">Quantity</th>
                                <th className="py-2 px-4 truncate">Avg Price</th>
                                <th className="py-2 px-4 truncate">Current Price</th>
                                <th className="py-2 px-4 truncate">PnL</th>
                                <th className="py-2 px-4 truncate">Change</th>
                                <th className="py-2 px-4 truncate">Change %</th>
                            </tr>
                        </thead>
                        <tbody>
                            {holdings.map((h) => {
                                const isProfit = (h.pnl ?? 0) >= 0;
                                const { change, changePercent } = calculateMetrics(h);

                                if (h.quantity === 0) return;

                                return (
                                    <tr key={`${h.symbol}-${h.orderType}`} className={`border-b border-background-dark`}>
                                        <td className="py-2 px-4 font-semibold">{h.symbol}</td>
                                        <td className="py-2 px-4 font-semibold">{h.orderType}</td>
                                        <td className="py-2 px-4">{h.quantity}</td>
                                        <td className="py-2 px-4">{h.price.toFixed(2)}</td>
                                        <td className="py-2 px-4">{h.currentPrice?.toFixed(2)}</td>
                                        <td className={`py-2 px-4 font-bold ${isProfit ? "text-green-600" : "text-red-600"}`}>{h.pnl?.toFixed(2)}</td>
                                        <td className={`py-2 px-4 ${isProfit ? "text-green-600" : "text-red-600"}`}>{change.toFixed(2)}</td>
                                        <td className={`py-2 px-4 ${isProfit ? "text-green-600" : "text-red-600"}`}>{changePercent.toFixed(2)}%</td>
                                    </tr>
                                );
                            })}

                            {holdings.length === 0 && isFetching && (
                                <tr>
                                    <td colSpan={8} className="py-4 text-center text-gray-500 animate-pulse">
                                        loading...
                                    </td>
                                </tr>
                            )}

                            {holdings.length === 0 && !isFetching && (
                                <tr>
                                    <td colSpan={8} className="py-4 text-center text-gray-500">
                                        No holdings
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
