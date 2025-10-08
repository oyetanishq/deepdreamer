import { useTradeStore } from "@/store/trade";
import { useAuthStore } from "@/store/user";
import { calculateMetrics } from "@/utils/trade-metrics";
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

    return (
        <div className="md:h-auto w-full flex flex-col gap-4 p-3 md:p-6 uppercase text-dark-green">
            <div>
                <div className="text-2xl font-bold">{user.fullName}</div>
                <div className="text-sm font-light text-background-dark/70 lowercase pl-5">{user.email}</div>
            </div>

            <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 bg-light-white border-1 border-background-dark shadow-[2px_2px_0px_#00000020] p-4">
                    <div className="text-sm">BALANCE</div>
                    <div className="text-xl font-bold flex">₹&ensp;{balance.toFixed(2)}</div>
                </div>

                <div className={`flex-1 bg-light-white border-1 border-background-dark shadow-[2px_2px_0px_#00000020] p-4 ${true ? "text-green-600" : "text-red-600"}`}>
                    <div className="text-sm">PROFIT / LOSS</div>
                    <div className="text-xl font-bold">₹&ensp;{123}</div>
                </div>
            </div>

            <div className="w-full relative py-4 px-6 flex flex-col gap-4 bg-light-white border-1 border-background-dark text-dark-green uppercase shadow-[4px_4px_0px_#00000020]">
                <div className="text-xl font-bold mb-2">All Positions</div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b-2 border-background-dark">
                                <th className="py-2 px-4 truncate">Symbol</th>
                                <th className="py-2 px-4 truncate">Type</th>
                                <th className="py-2 px-4 truncate">Action</th>
                                <th className="py-2 px-4 truncate">Status</th>
                                <th className="py-2 px-4 truncate">Quantity</th>
                                <th className="py-2 px-4 truncate">Price</th>
                                <th className="py-2 px-4 truncate">Current Price</th>
                                <th className="py-2 px-4 truncate">PnL</th>
                                <th className="py-2 px-4 truncate">Change</th>
                                <th className="py-2 px-4 truncate">Change %</th>
                            </tr>
                        </thead>
                        <tbody>
                            {positions.map((pos) => {
                                const { pnl, change, changePercent } = calculateMetrics(pos);
                                const isProfit = pnl >= 0;

                                return (
                                    <tr key={pos.positionId} className={`border-b border-background-dark ${pos.status === "open" && "bg-background-dark/10"}`}>
                                        <td className="py-2 px-4 font-semibold">{pos.symbol}</td>
                                        <td className="py-2 px-4 font-semibold">{pos.orderType}</td>
                                        <td className="py-2 px-4 font-semibold">{pos.action}</td>
                                        <td className="py-2 px-4 font-semibold">{pos.status}</td>
                                        <td className="py-2 px-4">{pos.quantity}</td>
                                        <td className="py-2 px-4">{pos.price.toFixed(2)}</td>
                                        <td className="py-2 px-4">{pos.currentPrice?.toFixed(2)}</td>
                                        <td className={`py-2 px-4 font-bold ${isProfit ? "text-green-600" : "text-red-600"}`}>{pnl.toFixed(2)}</td>
                                        <td className={`py-2 px-4 ${isProfit ? "text-green-600" : "text-red-600"}`}>{change.toFixed(2)}</td>
                                        <td className={`py-2 px-4 ${isProfit ? "text-green-600" : "text-red-600"}`}>{changePercent.toFixed(2)}%</td>
                                    </tr>
                                );
                            })}

                            {positions.length === 0 && isFetching && (
                                <tr>
                                    <td colSpan={7} className="py-4 text-center text-gray-500 animate-pulse">
                                        loading...
                                    </td>
                                </tr>
                            )}

                            {positions.length === 0 && !isFetching && (
                                <tr>
                                    <td colSpan={7} className="py-4 text-center text-gray-500">
                                        No open positions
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
