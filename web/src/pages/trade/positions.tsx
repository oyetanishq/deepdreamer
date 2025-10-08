import { useTradeStore } from "@/store/trade";
import { useAuthStore } from "@/store/user";
import { useEffect } from "react";

export interface Position {
    positionId: string;
    symbol: string;
    orderType: "ims" | "regular";
    action: "buy" | "sell";
    quantity: number;
    price: number;
    status: "open" | "closed";
    timestamp: string;
    closePrice?: number;
    pnl?: number;
    currentPrice?: number;
}

const calculateMetrics = (pos: Position) => {
    if (!pos.currentPrice) return { pnl: 0, change: 0, changePercent: 0 };
    const pnl = (pos.currentPrice - pos.price) * pos.quantity * (pos.action === "buy" ? 1 : -1);
    const change = pos.currentPrice - pos.price;
    const changePercent = (change / pos.price) * 100 * (pos.action === "buy" ? 1 : -1);
    return { pnl, change, changePercent };
};

export default function Positions() {
    const { token } = useAuthStore();
    const { positions, fetchPositions } = useTradeStore();

    useEffect(() => {
        fetchPositions(token!);
    }, []);

    useEffect(() => {
        const interval = setInterval(() => {
            fetchPositions(token!);
        }, 20 * 1000); // update every 20 sec

        return () => clearInterval(interval);
    }, [positions]);

    const openPositions = positions.filter((p) => p.status === "open");

    return (
        <div className="w-full flex-1 relative py-4 px-6 flex flex-col gap-4 bg-light-white border-1 lg:border-2 border-background-dark text-dark-green uppercase shadow-[4px_4px_0px_#00000020]">
            <div className="text-xl font-bold mb-2">Open Positions</div>

            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="border-b-2 border-background-dark">
                            <th className="py-2 px-4 truncate">Symbol</th>
                            <th className="py-2 px-4 truncate">Type</th>
                            <th className="py-2 px-4 truncate">Action</th>
                            <th className="py-2 px-4 truncate">Quantity</th>
                            <th className="py-2 px-4 truncate">Price</th>
                            <th className="py-2 px-4 truncate">Current Price</th>
                            <th className="py-2 px-4 truncate">PnL</th>
                            <th className="py-2 px-4 truncate">Change</th>
                            <th className="py-2 px-4 truncate">Change %</th>
                        </tr>
                    </thead>
                    <tbody>
                        {openPositions.map((pos) => {
                            const { pnl, change, changePercent } = calculateMetrics(pos);
                            const isProfit = pnl >= 0;

                            return (
                                <tr key={pos.positionId} className="border-b border-background-dark">
                                    <td className="py-2 px-4 font-semibold">{pos.symbol}</td>
                                    <td className="py-2 px-4 font-semibold">{pos.orderType}</td>
                                    <td className="py-2 px-4 font-semibold">{pos.action}</td>
                                    <td className="py-2 px-4">{pos.quantity}</td>
                                    <td className="py-2 px-4">{pos.price.toFixed(2)}</td>
                                    <td className="py-2 px-4">{pos.currentPrice?.toFixed(2)}</td>
                                    <td className={`py-2 px-4 font-bold ${isProfit ? "text-green-600" : "text-red-600"}`}>{pnl.toFixed(2)}</td>
                                    <td className={`py-2 px-4 ${isProfit ? "text-green-600" : "text-red-600"}`}>{change.toFixed(2)}</td>
                                    <td className={`py-2 px-4 ${isProfit ? "text-green-600" : "text-red-600"}`}>{changePercent.toFixed(2)}%</td>
                                </tr>
                            );
                        })}
                        {openPositions.length === 0 && (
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
    );
}
