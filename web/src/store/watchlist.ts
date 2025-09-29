import { create } from "zustand";

export interface StockDetails {
    symbol: string;
    shortName?: string;
    exchangeName?: string;
    regularMarketPrice?: number;
    regularMarketChange?: number;
    regularMarketChangePercent?: number;
}

export type Watchlist = StockDetails[][];

interface WatchlistStore {
    watchlist: Watchlist;
    isFetching: boolean;
    isUpdating: boolean;
    error: string | null;

    fetchWatchlist: (token: string) => Promise<void>;
    updateWatchlist: (token: string, newList: Watchlist) => Promise<void>;
}

const mockData: Watchlist = [
    [
        {
            symbol: "TCS.NS",
            exchangeName: "NSE",
            regularMarketChange: -3,
            regularMarketChangePercent: -0.10348039,
            regularMarketPrice: 2896.1,
            shortName: "TATA CONSULTANCY SERV LT",
        },
        {
            symbol: "GOLDCASE.BO",
            exchangeName: "BSE",
            regularMarketChange: 0.3199997,
            regularMarketChangePercent: 1.7877078,
            regularMarketPrice: 18.22,
            shortName: "Zerodha Mutual Fund",
        },
    ],
    [],
    [],
];

export const useWatchlistStore = create<WatchlistStore>((set) => ({
    watchlist: mockData,
    isFetching: false,
    isUpdating: false,
    error: null,

    fetchWatchlist: async (token) => {
        set({ isFetching: true, error: null });

        try {
            const res = await fetch(`${import.meta.env.VITE_REST_API}/watchlist`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            if (!res.ok) throw new Error("Failed to fetch watchlist");

            const data = await res.json();
            console.log(data);

            set({ watchlist: data["watchlist"], isFetching: false });
        } catch (err: any) {
            set({ error: err.message || "Error fetching watchlist", isFetching: false });
        }
    },

    updateWatchlist: async (token, newList) => {
        set({ isUpdating: true, error: null });

        try {
            const res = await fetch(`${import.meta.env.VITE_REST_API}/watchlist`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({ watchlist: newList }),
            });

            if (!res.ok) throw new Error("Failed to update watchlist");
            set({ watchlist: newList, isUpdating: false });
        } catch (err: any) {
            set({ error: err.message || "Error updating watchlist", isUpdating: false });
        }
    },
}));
