import WatchList from "@/pages/dashboard/watchlist";
import { useAuthStore } from "@/store/user";
import { Noise } from "@/components/noise";
import Header from "@/components/header";
import Profile from "@/pages/dashboard/profile";
import HorizontalScroll from "@/components/horizontal-scroll";

export default function Dashboard() {
    const { user } = useAuthStore();

    if (!user) return null;

    return (
        <div className="flex flex-1 flex-col relative w-full text-text-light font-display">
            {/* heading */}
            <Header />

            {/* main section */}
            <main className="flex-1 flex flex-col w-full h-full overflow-y-hidden">
                <HorizontalScroll items={[<WatchList />, <Profile />]} names={["watchlist", "holdings"]} />
            </main>

            {/* noise in page */}
            <Noise patternSize={250} patternScaleX={1} patternScaleY={1} patternRefreshInterval={4} patternAlpha={15} />
        </div>
    );
}
