import { IgrFinancialChart, IgrFinancialChartModule } from "igniteui-react-charts";
import { Loader } from "lucide-react";
import { useEffect, useState } from "react";

IgrFinancialChartModule.register();

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

export interface StockGraphParams {
    symbol: string;
    startdate: Date;
    enddate: Date;
    interval?: "1d" | "1wk" | "1mo";
}

export default function StockGraph({ symbol, startdate, enddate, interval }: StockGraphParams) {
    const [fetching, setFetching] = useState(false);
    const [error, setError] = useState("");
    const [data, setData] = useState([]);

    useEffect(() => {
        (async () => {
            setFetching(true);

            await fetch(`${import.meta.env.VITE_REST_API}/historical-data?symbol=${symbol}&startdate=${startdate.toISOString()}&enddate=${enddate.toISOString()}`)
                .then((res) => res.json())
                .then((res) => {
                    const fixedData = (res.historicalData as any[]).map((d) => ({ ...d, date: new Date(d.date) })).filter((d) => !isNaN(d.date.getTime()));

                    setData(fixedData as any);
                })
                .catch((res) => setError(res["error"] ?? "something went wrong"))
                .finally(() => setFetching(false));
        })();
    }, [symbol, startdate, enddate, interval]);

    return (
        <div className="flex-1 relative overflow-scroll">
            {/* interactive stock graph */}
            <IgrFinancialChart
                width="100%"
                height="100%"
                chartType="Candle"
                zoomSliderType="Candle"
                volumeType="Area"
                overlayBrushes="rgba(5, 138, 0, 0.17)"
                overlayOutlines="rgba(5, 138, 0, 0.4)"
                overlayThickness={1}
                isToolbarVisible={true}
                rangeSelectorOptions={[] as any}
                thickness={1}
                chartTitle={symbol.toUpperCase()}
                subtitle={`Between ${startdate.getDate()} ${MONTHS[startdate.getMonth()]} ${startdate.getFullYear()} to ${enddate.getDate()} ${MONTHS[enddate.getMonth()]}  ${enddate.getFullYear()}`}
                dataSource={data}
            />

            {/* loading screen while switching stock/interval/date */}
            <div
                className={`h-full w-full left-0 top-0 z-[99] absolute flex justify-center items-center gap-3 transition-all duration-300 ease-in-out
                ${fetching ? "opacity-100 pointer-events-auto backdrop-blur-xs" : "opacity-0 pointer-events-none backdrop-blur-none"}`}
            >
                <Loader className="size-5 animate-spin" />
                <span className="animate-pulse">loading...</span>
            </div>

            {/* error screen */}
            <div
                className={`h-full w-full left-0 top-0 z-[99] absolute flex justify-center items-center gap-3 transition-all duration-300 ease-in-out
                ${error.length && !fetching ? "opacity-100 pointer-events-auto backdrop-blur-xs" : "opacity-0 pointer-events-none backdrop-blur-none"}`}
            >
                <span className="text-red-600 text-xl">{error}</span>
            </div>
        </div>
    );
}
