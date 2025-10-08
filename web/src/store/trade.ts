import { create } from "zustand";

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

export interface TradeStore {
    positions: Position[];
    balance: number;

    isFetching: boolean;
    isUpdating: boolean;
    error: string | null;

    fetchPositions: (token: string) => Promise<void>;
    createOrder: (token: string, order: { symbol: string; quantity: number; action: "buy" | "sell"; orderType: "ims" | "regular" }) => Promise<void>;
}

export const useTradeStore = create<TradeStore>((set) => ({
    positions: [],
    balance: 0,
    isFetching: false,
    isUpdating: false,
    error: null,

    fetchPositions: async (token) => {
        set({ isFetching: true, error: null });

        try {
            const res = await fetch(`${import.meta.env.VITE_REST_API}/trade`, {
                headers: { Authorization: `Bearer ${token}` },
            });

            if (!res.ok) throw new Error("Failed to fetch positions");

            const data = await res.json();
            set({
                positions: data.positions ?? [],
                balance: data.balance ?? 0,
                isFetching: false,
            });
        } catch (err: any) {
            set({ error: err.message || "Error fetching positions", isFetching: false });
        }
    },

    createOrder: async (token, order) => {
        if (!order.symbol || typeof order.symbol !== "string" || !order.quantity || typeof order.quantity !== "number" || order.quantity <= 0 || !["buy", "sell"].includes(order.action) || !["ims", "regular"].includes(order.orderType)) {
            set({ error: "Invalid order data" });
            return;
        }

        set({ isUpdating: true, error: null });
        try {
            const res = await fetch(`${import.meta.env.VITE_REST_API}/trade`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify(order),
            });

            if (!res.ok) throw new Error("Failed to create order");

            const data = await res.json();
            set({
                positions: data.positions ?? [],
                balance: data.balance ?? 0,
                isUpdating: false,
            });
        } catch (err: any) {
            set({ error: err.message || "Error creating order", isUpdating: false });
        }
    },
}));
