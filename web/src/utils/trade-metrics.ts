import { type Position } from "@/store/trade";

export const calculateMetrics = (pos: Position) => {
    if (!pos.currentPrice) return { pnl: 0, change: 0, changePercent: 0 };

    const pnl = (pos.currentPrice - pos.price) * pos.quantity * (pos.action === "buy" ? 1 : -1);
    const change = pos.currentPrice - pos.price;
    const changePercent = (change / pos.price) * 100 * (pos.action === "buy" ? 1 : -1);

    return { pnl, change, changePercent };
};

export const aggregateHoldings = (positions: Position[]) => {
    const map = new Map<string, Position>();

    positions.forEach((pos) => {
        const key = `${pos.symbol}-${pos.orderType}`;
        const existing = map.get(key);

        if (existing) {
            const totalQty = existing.quantity + pos.quantity;

            const avgPrice = (existing.price * existing.quantity + pos.price * pos.quantity) / totalQty;

            map.set(key, {
                ...existing,
                quantity: totalQty,
                price: avgPrice,
                currentPrice: pos.currentPrice, // assuming currentPrice is updated
            });
        } else map.set(key, { ...pos });
    });

    return Array.from(map.values());
};

export const calculateTotalPnL = (holdings: Position[]) => {
    return holdings.reduce((acc, h) => acc + (h.pnl ?? 0), 0);
};
