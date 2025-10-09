import type { StockHistoricalData } from "@/pages/backtest/code-runner";

export const BACKTEST_MOMENTUM_TEMPLATE = `import { type Asset, Action, macd, rsi } from "indicatorts";

/**
 * Momentum Confirmation Strategy
 * Combines MACD and RSI indicators for stronger trend confirmation.
 *
 * Logic:
 * - BUY when MACD is bullish and RSI confirms upward momentum.
 * - SELL when MACD is bearish and RSI confirms downward momentum.
 * - HOLD when signals disagree or are neutral.
 */

const strategy = ({ closings }: Asset): Action[] => {
    // Compute indicators
    const macdResult = macd(closings); // returns { macdLine, signalLine }
    const rsiResult = rsi(closings);   // returns RSI values for each point

    const actions: Action[] = [];

    // first point has no previous
    actions.push(Action.HOLD);

    // starting with second point
    for (let i = 1; i < closings.length; i++) {
        const prevMACD = macdResult.macdLine[i - 1];
        const prevSignal = macdResult.signalLine[i - 1];

        const currMACD = macdResult.macdLine[i];
        const currSignal = macdResult.signalLine[i];

        const currRSI = rsiResult[i];
        const prevRSI = rsiResult[i - 1];

        // Detect MACD crossovers
        const bullishCross = prevMACD <= prevSignal && currMACD > currSignal;
        const bearishCross = prevMACD >= prevSignal && currMACD < currSignal;

        // Detect RSI trend
        const risingRSI = currRSI > prevRSI && currRSI > 50;
        const fallingRSI = currRSI < prevRSI && currRSI < 50;

        // Combine signals
        if (bullishCross && risingRSI) actions.push(Action.BUY);           // BUY
        else if (bearishCross && fallingRSI) actions.push(Action.SELL);    // SELL
        else actions.push(Action.HOLD);                                    // HOLD
    }

    return actions;
};




`;

export const injectTestingCode = (user_code: string, stockData: StockHistoricalData) => {
    const stockDataString = JSON.stringify(stockData, (_, value) => (value instanceof Date ? `new Date("${value.toISOString()}")` : value));
    const wrappedCode = `
        import { backtest } from "indicatorts";

        ${user_code}

        const stockData = ${stockDataString};
        const results = backtest(stockData, [
            {
                name: "test 1",
                strategy,
            },
        ]);

        console.log("gain: ", results[0].gain);
    `;

    return wrappedCode;
};
