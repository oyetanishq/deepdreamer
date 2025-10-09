/**
 * Acceleration Bands. Plots upper and lower envelope bands
 * around a simple moving average.
 *
 * Upper Band = SMA(High * (1 + 4 * (High - Low) / (High + Low)))
 * Middle Band = SMA(Closing)
 * Lower Band = SMA(Low * (1 - 4 * (High - Low) / (High + Low)))
 *
 * @param highs high values.
 * @param lows low values.
 * @param closings closing values.
 * @param config configuration.
 * @return acceleration band.
 */
declare function ab(highs: number[], lows: number[], closings: number[], config?: ABConfig): ABResult;
export { ab };
export { ab as accelerationBands };

/**
 * Optional configuration of acceleration bands parameters.
 */
export declare interface ABConfig {
    period?: number;
    multiplier?: number;
}

/**
 * The default configuration of acceleration bands.
 */
export declare const ABDefaultConfig: Required<ABConfig>;

/**
 * Acceleration bands result object.
 */
export declare interface ABResult {
    upper: number[];
    middle: number[];
    lower: number[];
}

/**
 * Absolute values of the given values.
 * @param values values array.
 * @return absolute values.
 */
export declare function abs(values: number[]): number[];

/**
 * Acceleration bands strategy function.
 *
 * @param asset asset object.
 * @param config configuration.
 * @return strategy actions.
 */
declare function abStrategy(asset: Asset, config?: ABConfig): Action[];
export { abStrategy };
export { abStrategy as accelerationBandsStrategy };

/**
 * Strategy action.
 */
export declare enum Action {
    SELL = -1,
    HOLD = 0,
    BUY = 1,
}

/**
 * Accumulation/Distribution Indicator (A/D). Cumulative indicator
 * that uses volume and price to assess whether a stock is
 * being accumulated or distributed.
 *
 * MFM = ((Closing - Low) - (High - Closing)) / (High - Low)
 * MFV = MFM * Period Volume
 * AD = Previous AD + CMFV
 *
 * @param highs high values.
 * @param lows low values.
 * @param closings closing values.
 * @param volume volume values.
 * @return ad values.
 */
declare function ad(highs: number[], lows: number[], closings: number[], volume: number[]): number[];
export { ad as accumulationDistribution };
export { ad };

/**
 * Adds values2 to values1.
 * @param values1 values one.
 * @param values2 values two.
 * @return result array.
 */
export declare function add(values1: number[], values2: number[]): number[];

/**
 * Adds n to values.
 * @param n add value.
 * @param values values array.
 * @return result array.
 */
export declare function addBy(n: number, values: number[]): number[];

/**
 * Awesome Oscillator (AO).
 *
 * Median Price = ((Low + High) / 2).
 * AO = 5-Period SMA - 34-Period SMA.
 *
 * @param highs high values.
 * @param lows low values.
 * @param config configuration.
 * @return awesome oscillator.
 */
declare function ao(highs: number[], lows: number[], config?: AOConfig): number[];
export { ao };
export { ao as awesomeOscillator };

/**
 * Optional configuration of AO parameters.
 */
export declare interface AOConfig {
    fast?: number;
    slow?: number;
}

/**
 * The default configuration of AO.
 */
export declare const AODefaultConfig: Required<AOConfig>;

/**
 * Awesome oscillator strategy function.
 *
 * @param asset asset object.
 * @param config configuration.
 * @return strategy actions.
 */
declare function aoStrategy(asset: Asset, config?: AOConfig): Action[];
export { aoStrategy };
export { aoStrategy as awesomeOscillatorStrategy };

/**
 * Absolute Price Oscillator (APO) function calculates the technical indicator
 * that is used to follow trends. APO crossing above zero indicates bullish,
 * while crossing below zero indicates bearish. Positive value is upward
 * trend, while negative value is downward trend.
 *
 * Fast = EMA(fastPeriod, values)
 * Slow = EMA(slowPeriod, values)
 * APO = Fast - Slow
 *
 * @param values values array.
 * @param config configuration.
 * @return apo array.
 */
declare function apo(values: number[], config?: APOConfig): number[];
export { apo as absolutePriceOscillator };
export { apo };

/**
 * Optional configuration of APO parameters.
 */
export declare interface APOConfig {
    fast?: number;
    slow?: number;
}

/**
 * The default configuration of APO.
 */
export declare const APODefaultConfig: Required<APOConfig>;

/**
 * Absolute Price Oscillator (APO) strategy function.
 *
 * @param asset asset object.
 * @param config configuration.
 * @return strategy actions.
 */
declare function apoStrategy(asset: Asset, config?: APOConfig): Action[];
export { apoStrategy as absolutePriceOscillatorStrategy };
export { apoStrategy };

/**
 * Apply the actions on the closing values to calculate gains.
 *
 * @param closings closing values.
 * @param actions strategy actions.
 * @return strategy gains.
 */
export declare function applyActions(closings: number[], actions: Action[]): number[];

/**
 * Aroon Indicator. It is a technical indicator that is used to identify trend changes
 * in the price of a stock, as well as the strength of that trend. It consists of two
 * lines, Arron Up, and Aroon Down. The Aroon Up line measures the strength of the
 * uptrend, and the Aroon Down measures the strength of the downtrend. When Aroon Up
 * is above Aroon Down, it indicates bullish price, and when Aroon Down is above
 * Aroon Up, it indicates bearish price.
 *
 * Aroon Up = ((25 - Period Since Last 25 Period High) / 25) * 100
 * Aroon Down = ((25 - Period Since Last 25 Period Low) / 25) * 100
 *
 * @param highs highs values.
 * @param lows lows values.
 * @param config configuration.
 * @return aroon result.
 */
export declare function aroon(highs: number[], lows: number[], config?: AroonConfig): AroonResult;

/**
 * Optional configuration of Aroon parameters.
 */
export declare interface AroonConfig {
    period?: number;
}

/**
 * The default configuration of Aroon.
 */
export declare const AroonDefaultConfig: Required<AroonConfig>;

/**
 * Aroon result.
 */
export declare interface AroonResult {
    up: number[];
    down: number[];
}

/**
 * Aroon strategy.
 * @param asset asset object.
 * @param config configuration.
 * @return strategy actions.
 */
export declare function aroonStrategy(asset: Asset, config?: AroonConfig): Action[];

/**
 * Asset object.
 */
export declare interface Asset {
    dates: Date[];
    openings: number[];
    closings: number[];
    highs: number[];
    lows: number[];
    volumes: number[];
}

/**
 * Average True Range (ATR). It is a technical analysis indicator that
 * measures market volatility by decomposing the entire range of stock
 * prices for that period.
 *
 * TR = Max((High - Low), (High - Closing), (Closing - Low))
 * ATR = SMA TR
 *
 * @param highs high values.
 * @param lows low values.
 * @param closings closing values.
 * @param config configuration.
 * @return atr tr line and atr line.
 */
declare function atr(highs: number[], lows: number[], closings: number[], config?: ATRConfig): ATRResult;
export { atr };
export { atr as averageTrueRange };

/**
 * Optional configuration of ATR parameters.
 */
export declare interface ATRConfig {
    period?: number;
}

/**
 * The default configuration of ATR.
 */
export declare const ATRDefaultConfig: Required<ATRConfig>;

/**
 * Average true range result.
 */
export declare interface ATRResult {
    trLine: number[];
    atrLine: number[];
}

/**
 * Backtests the given strategies.
 *
 * @param asset asset object.
 * @param infos strategy infos.
 * @return strategy results.
 */
export declare function backtest(asset: Asset, infos: StrategyInfo[]): StrategyResult[];

/**
 * Bollinger Bands.
 *
 * Middle Band = 20-Period SMA.
 * Upper Band = 20-Period SMA + 2 (20-Period Std)
 * Lower Band = 20-Period SMA - 2 (20-Period Std)
 *
 * @param closings closing values.
 * @param config configuration.
 * @return bollinger bands.
 */
declare function bb(closings: number[], config?: BBConfig): BBResult;
export { bb };
export { bb as bollingerBands };

/**
 * Optional configuration of Bollinger bands parameters.
 */
export declare interface BBConfig {
    period?: number;
}

/**
 * The default configuration of Bollinger bands.
 */
export declare const BBDefaultConfig: Required<BBConfig>;

/**
 * Bollinger bands result object.
 */
export declare interface BBResult {
    upper: number[];
    middle: number[];
    lower: number[];
}

/**
 * Bollinger bands strategy function.
 *
 * @param asset asset object.
 * @param config configuration.
 * @return strategy actions.
 */
declare function bbStrategy(asset: Asset, config?: BBConfig): Action[];
export { bbStrategy };
export { bbStrategy as bollingerBandsStrategy };

/**
 * Bollinger Band Width. It measures the percentage difference between the
 * upper band and the lower band. It decreases as Bollinger Bands narrows
 * and increases as Bollinger Bands widens
 *
 * During a period of rising price volatity the band width widens, and
 * during a period of low market volatity band width contracts.
 *
 * Band Width = (Upper Band - Lower Band) / Middle Band
 *
 * @param bb bollinger bands.
 * @param config configuration.
 * @return bollinger bands width result.
 */
declare function bbw(bb: BBResult, config?: BBWConfig): BBWResult;
export { bbw };
export { bbw as bollingerBandsWidth };

/**
 * Optional configuration of Bollinger bands width parameters.
 */
export declare interface BBWConfig {
    period?: number;
}

/**
 * The default configuration of Bollinger bands width.
 */
export declare const BBWDefaultConfig: Required<BBWConfig>;

/**
 * Bollinger bands width result.
 */
export declare interface BBWResult {
    width: number[];
    widthEma: number[];
}

/**
 * Binary search tree object.
 */
export declare class BinarySearchTree {
    private root;
    /**
     * Inserts the given value.
     * @param value numeric value.
     */
    insert(value: number): void;
    /**
     * Removes the given value.
     * @param value numeric value.
     * @return value removed.
     */
    remove(value: number): boolean;
    /**
     * Min value.
     * @return min value.
     */
    min(): number;
    /**
     * Max value.
     * @return max value.
     */
    max(): number;
    /**
     * Removes the node info.
     * @param info node info.
     */
    private removeNode;
    /**
     * Min node function returns the min node and its parent.
     * @param root root node.
     * @return node info.
     */
    private static minNode;
    /**
     * Max node funection returns the mac node and its parent.
     * @param root root node.
     * @return node info.
     */
    private static maxNode;
}

/**
 * The Balance of Power (BOP) function calculates the strength of buying and
 * selling pressure. Positive value indicates an upward trend, and negative
 * value indicates a downward trend. Zero indicates a balance between
 * the two.
 *
 * BOP = (Closing - Opening) / (High - Low)
 *
 * @param openings opening values.
 * @param highs high values.
 * @param lows low values.
 * @param closings closing values.
 * @return balance of power values.
 */
declare function bop(openings: number[], highs: number[], lows: number[], closings: number[]): number[];
export { bop as balanceOfPower };
export { bop };

/**
 * Balance of power strategy.
 *
 * @param asset asset object.
 * @return strategy actions.
 */
declare function bopStrategy(asset: Asset): Action[];
export { bopStrategy as balanceOfPowerStrategy };
export { bopStrategy };

/**
 * Buy and hold strategy.
 *
 * @param asset asset object.
 * @return strategy actions.
 */
export declare function buyAndHoldStrategy(asset: Asset): Action[];

/**
 * The Community Channel Index (CCI) is a momentum-based oscillator
 * used to help determine when an investment vehicle is reaching a
 * condition of being overbought or oversold.
 *
 * Moving Average = Sma(Period, Typical Price)
 * Mean Deviation = Sma(Period, Abs(Typical Price - Moving Average))
 * CMI = (Typical Price - Moving Average) / (0.015 * Mean Deviation)
 *
 * @param highs high values.
 * @param lows low values.
 * @param closings closing values.
 * @param config configuration.
 * @returns cmi values.
 */
declare function cci(highs: number[], lows: number[], closings: number[], config?: CCIConfig): number[];
export { cci };
export { cci as communityChannelIndex };

/**
 * Optional configuration of CCI parameters.
 */
export declare interface CCIConfig {
    period?: number;
}

/**
 * The default configuration of CCI.
 */
export declare const CCIDefaultConfig: Required<CCIConfig>;

/**
 * Chandelier Exit. It sets a trailing stop-loss based on the
 * Average True Value (ATR).
 *
 * Long Exit = 22-Period SMA High - ATR(22) * 3
 * Chandelier Exit Short = 22-Period SMA Low + ATR(22) * 3
 *
 * @param highs high values.
 * @param lows low values.
 * @param closings closing values.
 * @param config configuration.
 * @return chandelier exit.
 */
declare function ce(highs: number[], lows: number[], closings: number[], config?: CEConfig): CEResult;
export { ce };
export { ce as chandelierExit };

/**
 * Optional configuration of Chandelier exit parameters.
 */
export declare interface CEConfig {
    period?: number;
}

/**
 * The default configuration of Chandelier exit.
 */
export declare const CEDefaultConfig: Required<CEConfig>;

/**
 * Chandelier exit result object.
 */
export declare interface CEResult {
    long: number[];
    short: number[];
}

/**
 * The Chande Forecast Oscillator developed by Tushar Chande The Forecast
 * Oscillator plots the percentage difference between the closing price and
 * the n-period linear regression forecasted price. The oscillator is above
 * zero when the forecast price is greater than the closing price and less
 * than zero if it is below.
 *
 * R = Linreg(Closing)
 * CFO = ((Closing - R) / Closing) * 100
 *
 * @param closings closing values.
 * @return cfo values.
 */
declare function cfo(closings: number[]): number[];
export { cfo };
export { cfo as chandeForecastOscillator };

/**
 * Optional configuration of Chande forecast oscillator parameters.
 */
export declare interface CFOConfig {
    period?: number;
}

/**
 * The default configuration of Chande forecast oscillator.
 */
export declare const CFODefaultConfig: Required<CFOConfig>;

/**
 * Chande forecast oscillator strategy.
 *
 * @param asset asset object.
 * @return strategy actions.
 */
declare function cfoStrategy(asset: Asset): Action[];
export { cfoStrategy };
export { cfoStrategy as chandeForecastOscillatorStrategy };

/**
 * Change between the current value and the value n before.
 * @param n shift amount.
 * @param values values array.
 * @returns changes array.
 */
export declare function changes(n: number, values: number[]): number[];

/**
 * Chart object.
 */
export declare class Chart {
    private canvas;
    private context;
    private dataSets;
    private dateSetsChanged;
    private xScaler;
    private yScaler;
    private xFocus;
    /**
     * Constructor.
     * @param id canvas id.
     */
    constructor(id: string);
    /**
     * Add the data set.
     * @param dataSet data set.
     */
    add(dataSet: DataSet): void;
    /**
     * Removes the data set by the given legend.
     * @param legend data set legend value.
     * @return data set is removed.
     */
    remove(legend: string): boolean;
    /**
     * Draw canvas.
     */
    draw(): void;
    /**
     * Draws the data sets.
     */
    private drawDataSets;
    /**
     * Style at given index.
     * @param dataSet data set.
     * @param index at index.
     * @return at style.
     */
    private styleAtIndex;
    /**
     * Draws focus line and focused values.
     */
    private drawFocus;
    /**
     * Draws the focus line.
     */
    private drawFocusLine;
    /**
     * Draws the focused values.
     */
    private drawFocusedValues;
    /**
     * Calculates the chart height.
     * @return chart height.
     */
    private chartHeight;
    /**
     * Updates scalers.
     */
    private updateScalers;
    /**
     * On mouse move event.
     * @param ev mouse event.
     */
    private onMouseMove;
    /**
     * On mouse out event.
     */
    private onMouseOut;
}

/**
 * Checkes the values lenghts.
 * @param values values list.
 */
export declare function checkSameLength(...values: number[][]): void;

/**
 * The Chaikin Money Flow (CMF) measures the amount of money flow volume
 * over a given period.
 *
 * Money Flow Multiplier = ((Closing - Low) - (High - Closing)) / (High - Low)
 * Money Flow Volume = Money Flow Multiplier * Volume
 * Chaikin Money Flow = Sum(20, Money Flow Volume) / Sum(20, Volume)
 *
 * @param highs high values.
 * @param lows low values.
 * @param closings closing values.
 * @param volumes volume values.
 * @param config configuration.
 * @returns cmf values.
 */
declare function cmf(highs: number[], lows: number[], closings: number[], volumes: number[], config?: CMFConfig): number[];
export { cmf as chaikinMoneyFlow };
export { cmf };

/**
 * Optional configuration of CMF parameters.
 */
export declare interface CMFConfig {
    period?: number;
}

/**
 * The default configuration of CMF.
 */
export declare const CMFDefaultConfig: Required<CMFConfig>;

/**
 * The chaikin money flow strategy uses the cmf values that are generated
 * by the Chaikin Money Flow (CMF) indicator function to provide a BUY
 * action when cmf is less than zero, a SELL action when cmf is
 * greather than zero, a HOLD action otherwise.
 *
 * @param asset asset object.
 * @param config configuration.
 * @returns strategy actions.
 */
declare function cmfStrategy(asset: Asset, config?: CMFConfig): Action[];
export { cmfStrategy as chaikinMoneyFlowStrategy };
export { cmfStrategy };

/**
 * The ChaikinOscillator function measures the momentum of the
 * Accumulation/Distribution (A/D) using the Moving Average
 * Convergence Divergence (MACD) formula. It takes the
 * difference between fast and slow periods EMA of the A/D.
 * Cross above the A/D line indicates bullish.
 *
 * CO = Ema(fastPeriod, AD) - Ema(slowPeriod, AD)
 *
 * @param highs high values.
 * @param lows low values.
 * @param closings closing values.
 * @param volumes volume values.
 * @param config configuration.
 * @return chaikin oscillator.
 */
declare function cmo(highs: number[], lows: number[], closings: number[], volumes: number[], config?: CMOConfig): CMOResult;
export { cmo as chaikinOscillator };
export { cmo };

/**
 * Optional configuration of Chaikin oscillator parameters.
 */
export declare interface CMOConfig {
    fast?: number;
    slow?: number;
}

/**
 * The default configuration of Chaikin oscillator.
 */
export declare const CMODefaultConfig: Required<CMOConfig>;

/**
 * Chaikin oscillator result object.
 */
export declare interface CMOResult {
    adResult: number[];
    cmoResult: number[];
}

/**
 * Company info.
 */
export declare interface CompanyInfo {
    symbol: string;
    name: string;
    sector: string;
    subIndustry: string;
}

/**
 * Company result.
 */
export declare interface CompanyResult {
    companyInfo: CompanyInfo;
    strategyResults: StrategyResult[];
}

/**
 * Company result sort by.
 */
export declare enum CompanyResultSortBy {
    SYMBOL = 0,
    NAME = 1,
    STRATEGY = 2,
    GAIN = 3,
    ACTION = 4,
}

/**
 * Computes the strategy stats.
 *
 * @param companyResults company results.
 * @return stats array.
 */
export declare function computeStrategyStats(companyResults: CompanyResult[]): StrategyStats[];

/**
 * Concats the given assets.
 *
 * @param asset1 first asset.
 * @param asset2 second asset.
 * @return new asset.
 */
export declare function concatAssets(asset1: Asset, asset2: Asset): Asset;

/**
 * Data set.
 */
export declare interface DataSet {
    legend: string;
    values: number[];
    style?: string | string[];
    width?: number;
}

/**
 * DaysAgo function returns a date for the given days ago.
 * @param days days ago.
 * @return date object.
 */
export declare function daysAgo(days: number): Date;

/**
 * DaysLaterFrom function returns a date later from given
 * date in given days.
 * @param date date object.
 * @param days days later.
 * @return date object.
 */
export declare function daysLaterFrom(date: Date, days: number): Date;

/**
 * The Donchian Channel (DC) calculates three lines generated by moving average
 * calculations that comprise an indicator formed by upper and lower bands
 * around a midrange or median band. The upper band marks the highest
 * price of an asset while the lower band marks the lowest price of
 * an asset, and the area between the upper and lower bands
 * represents the Donchian Channel.
 *
 * Upper Channel = Mmax(closings, { period })
 * Lower Channel = Mmin(closings, { period })
 * Middle Channel = (Upper Channel + Lower Channel) / 2
 *
 * @param closings closing values.
 * @param config configuration.
 * @returns dc result.
 */
declare function dc(closings: number[], config?: DCConfig): DCResult;
export { dc };
export { dc as donchianChannel };

/**
 * Optional configuration of DC parameters.
 */
export declare interface DCConfig {
    period?: number;
}

/**
 * The default configuration of DC.
 */
export declare const DCDefaultConfig: Required<DCConfig>;

/**
 * Donchian channel result object.
 */
export declare interface DCResult {
    upper: number[];
    middle: number[];
    lower: number[];
}

/**
 * Dema calculates the Double Exponential Moving Average (DEMA).
 *
 * DEMA = (2 * EMA(values)) - EMA(EMA(values))
 *
 * @param values values array.
 * @param config configuration
 * @return dema values.
 */
declare function dema(values: number[], config?: DEMAConfig): number[];
export { dema };
export { dema as doubleExponentialMovingAverage };

/**
 * Optional configuration of DEMA parameters.
 */
export declare interface DEMAConfig {
    period?: number;
}

/**
 * The default configuration of DEMA.
 */
export declare const DEMADefaultConfig: Required<DEMAConfig>;

/**
 * Divides values1 by values2.
 * @param values1 values one.
 * @param values2 values two.
 * @return result array.
 */
export declare function divide(values1: number[], values2: number[]): number[];

/**
 * Divides values by n.
 * @param n divide value.
 * @param values values array.
 * @return result array.
 */
export declare function divideBy(n: number, values: number[]): number[];

/**
 * Exponential moving average (EMA).
 * @param values values array.
 * @param config configuration.
 * @return EMA values.
 */
declare function ema(values: number[], config?: EMAConfig): number[];
export { ema };
export { ema as exponentialMovingAverage };

/**
 * Optional configuration of EMA parameters.
 */
export declare interface EMAConfig {
    period?: number;
}

/**
 * The default configuration of EMA.
 */
export declare const EMADefaultConfig: Required<EMAConfig>;

/**
 * The Ease of Movement (EMV) is a volume based oscillator measuring
 * the ease of price movement.
 *
 * Distance Moved = ((High + Low) / 2) - ((Priod High + Prior Low) /2)
 * Box Ratio = ((Volume / 100000000) / (High - Low))
 * EMV(1) = Distance Moved / Box Ratio
 * EMV(14) = SMA(14, EMV(1))
 *
 * @param highs high values.
 * @param lows low values.
 * @param volumes volume values.
 * @param config configuration.
 * @return ease of movement values.
 */
declare function emv(highs: number[], lows: number[], volumes: number[], config?: EMVConfig): number[];
export { emv as easeOfMovement };
export { emv };

/**
 * Optional configuration of EMV parameters.
 */
export declare interface EMVConfig {
    period?: number;
}

/**
 * The default configuration of EMV.
 */
export declare const EMVDefaultConfig: Required<EMVConfig>;

/**
 * Ease of movement strategy.
 *
 * @param asset asset object.
 * @param config configuration.
 * @returns strategy actions.
 */
declare function emvStrategy(asset: Asset, config?: EMVConfig): Action[];
export { emvStrategy as easeOfMovementStrategy };
export { emvStrategy };

/**
 * Extracts the sign of the values. Returns 1 for the
 * positive and zero, and -1 for the negative.
 * @param values values array.
 * @return sign values.
 */
export declare function extractSigns(values: number[]): number[];

/**
 * The Force Index (FI) uses the closing price and the volume to assess
 * the power behind a move and identify turning points.
 *
 * Force Index = EMA(period, (Current - Previous) * Volume)
 *
 * @param closings closing values.
 * @param volumes volume values.
 * @param config configuration.
 * @return force index.
 */
declare function fi(closings: number[], volumes: number[], config?: FIConfig): number[];
export { fi };
export { fi as forceIndex };

/**
 * Optional configuration of FI parameters.
 */
export declare interface FIConfig {
    period?: number;
}

/**
 * The default configuration of FI.
 */
export declare const FIDefaultConfig: Required<FIConfig>;

/**
 * Force index strategy function.
 *
 * @param asset asset object.
 * @param config configuration.
 * @returns strategy actions.
 */
declare function fiStrategy(asset: Asset, config?: FIConfig): Action[];
export { fiStrategy };
export { fiStrategy as forceIndexStrategy };

/**
 * Generates numbers.
 *
 * @param begin begin number.
 * @param end end number.
 * @param step step number.
 * @return generated numbers.
 */
export declare function generateNumbers(begin: number, end: number, step: number): number[];

/**
 * Ichimoku Cloud. Also known as Ichimoku Kinko Hyo, is a versatile indicator
 * that defines support and resistence, identifies trend direction, gauges
 * momentum, and provides trading signals.
 *
 * Tenkan-sen (Conversion Line) = (9-Period High + 9-Period Low) / 2
 * Kijun-sen (Base Line) = (26-Period High + 26-Period Low) / 2
 * Senkou Span A (Leading Span A) = (Conversion Line + Base Line) / 2 projected 26 periods in the future
 * Senkou Span B (Leading Span B) = (52-Period High + 52-Period Low) / 2 projected 26 periods in the future
 * Chikou Span (Lagging Span) = Closing plotted 26 periods in the past.
 *
 * @param highs high values.
 * @param lows low values.
 * @param closings closing values.
 * @param config configuration.
 * @return ichimoku cloud result object.
 */
export declare function ichimokuCloud(highs: number[], lows: number[], closings: number[], config?: IchimokuCloudConfig): IchimokuCloudResult;

/**
 * Optional configuration of Ichimoku cloud parameters.
 */
export declare interface IchimokuCloudConfig {
    short?: number;
    medium?: number;
    long?: number;
    close?: number;
}

/**
 * The default configuration of Ichimoku cloud.
 */
export declare const IchimokuCloudDefaultConfig: Required<IchimokuCloudConfig>;

/**
 * Ichimoku cloud result object.
 */
export declare interface IchimokuCloudResult {
    tenkan: number[];
    kijun: number[];
    ssa: number[];
    ssb: number[];
    laggingSpan: number[];
}

/**
 * Ichimoku cloud.
 *
 * @param asset asset object.
 * @oaram config configuration.
 * @return strategy actions.
 */
export declare function ichimokuCloudStrategy(asset: Asset, config?: IchimokuCloudConfig): Action[];

/**
 * The Keltner Channel (KC) provides volatility-based bands that are placed
 * on either side of an asset's price and can aid in determining the
 * direction of a trend.
 *
 * Middle Line = EMA(period, closings)
 * Upper Band = EMA(period, closings) + 2 * ATR(period, highs, lows, closings)
 * Lower Band = EMA(period, closings) - 2 * ATR(period, highs, lows, closings)
 *
 * @param highs high values.
 * @param lows low values.
 * @param closings closing values.
 * @param config configuration.
 * @returns kc result.
 */
declare function kc(highs: number[], lows: number[], closings: number[], config?: KCConfig): KCResult;
export { kc };
export { kc as keltnerChannel };

/**
 * Optional configuration of KC parameters.
 */
export declare interface KCConfig {
    period?: number;
}

/**
 * The default configuration of KC.
 */
export declare const KCDefaultConfig: Required<KCConfig>;

/**
 * Keltner channel result object.
 */
export declare interface KCResult {
    upper: number[];
    middle: number[];
    lower: number[];
}

/**
 * The kdj function calculates the KDJ indicator, also known as
 * the Random Index. KDJ is calculated similar to the Stochastic
 * Oscillator with the difference of having the J line. It is
 * used to analyze the trend and entry points.
 *
 * The K and D lines show if the asset is overbought when they
 * crosses above 80%, and oversold when they crosses below
 * 20%. The J line represents the divergence.
 *
 * RSV = ((Closing - Min(Low, rPeriod))
 *       / (Max(High, rPeriod) - Min(Low, rPeriod))) * 100
 * K = Sma(RSV, kPeriod)
 * D = Sma(K, dPeriod)
 * J = (3 * K) - (2 * D)
 *
 * @param highs high values.
 * @param lows low values.
 * @param closings closing values.
 * @param config configuration.
 * @return kdj result.
 */
declare function kdj(highs: number[], lows: number[], closings: number[], config?: KDJConfig): KDJResult;
export { kdj };
export { kdj as randomIndex };

/**
 * Optional configuration of KDJ parameters.
 */
export declare interface KDJConfig {
    rPeriod?: number;
    kPeriod?: number;
    dPeriod?: number;
}

/**
 * The default configuration of KDJ.
 */
export declare const KDJDefaultConfig: Required<KDJConfig>;

/**
 * KDJ result.
 */
export declare interface KDJResult {
    k: number[];
    d: number[];
    j: number[];
}

/**
 * KDJ strategy.
 * @param asset asset object.
 * @param config configuration.
 * @return strategy actions.
 */
export declare function kdjStrategy(asset: Asset, config?: KDJConfig): Action[];

/**
 * Least square.
 *
 * y = mx + b
 * b = y-intercept
 * y = slope
 *
 * m = (n * sumXY - sumX * sumY) / (n * sumX2 - sumX * sumX)
 * b = (sumY - m * sumX) / n
 *
 * @param x x values.
 * @param y y values.
 * @return least square result object.
 */
export declare function leastSquare(x: number[], y: number[]): LeastSquareResult;

/**
 * Least square result object.
 */
export declare interface LeastSquareResult {
    m: number;
    b: number;
}

/**
 * Linear regression using least square method.
 *
 * y = mx + b
 *
 * @param x x values.
 * @param y y values.
 * @return regression values.
 */
export declare function linearRegressionUsingLeastSquare(x: number[], y: number[]): number[];

/**
 * Moving Average Convergence Divergence (MACD).
 *
 * MACD = 12-Period EMA - 26-Period EMA.
 * Signal = 9-Period EMA of MACD.
 *
 * @param closings closing values.
 * @param config configuration.
 * @return macd result.
 */
declare function macd(closings: number[], config?: MACDConfig): MACDResult;
export { macd };
export { macd as movingAverageConvergenceDivergence };

/**
 * Optional configuration of MACD parameters.
 */
export declare interface MACDConfig {
    fast?: number;
    slow?: number;
    signal?: number;
}

/**
 * The default configuration of MACD.
 */
export declare const MACDDefaultConfig: Required<MACDConfig>;

export declare interface MACDResult {
    macdLine: number[];
    signalLine: number[];
}

/**
 * MACD strategy.
 * @param asset asset object.
 * @param config configuration.
 * @return strategy actions.
 */
declare function macdStrategy(asset: Asset, config?: MACDConfig): Action[];
export { macdStrategy };
export { macdStrategy as movingAverageConvergenceDivergenceStrategy };

/**
 * Max value of rows.
 * @param values values arrays.
 * @return max rows.
 */
export declare function max(...values: number[][]): number[];

/**
 * Moving Chande Forecast Oscillator calculates based on
 * the given period.
 *
 * The Chande Forecast Oscillator developed by Tushar Chande The Forecast
 * Oscillator plots the percentage difference between the closing price and
 * the n-period linear regression forecasted price. The oscillator is above
 * zero when the forecast price is greater than the closing price and less
 * than zero if it is below.
 *
 * R = Linreg(Closing)
 * CFO = ((Closing - R) / Closing) * 100
 *
 * @param closings closing values.
 * @param config configuration.
 * @return moving cfo.
 */
declare function mcfo(closings: number[], config?: MCFOConfig): number[];
export { mcfo };
export { mcfo as movingChandeForecastOscillator };

/**
 * Optional configuration of moving Chande forecast oscillator parameters.
 */
export declare interface MCFOConfig {
    period?: number;
}

/**
 * The default configuration of moving Chande forecast oscillator.
 */
export declare const MCFODefaultConfig: Required<MCFOConfig>;

/**
 * The Money Flow Index (MFI) analyzes both the closing price and the volume
 * to measure to identify overbought and oversold states. It is similar to
 * the Relative Strength Index (RSI), but it also uses the volume.
 *
 * Raw Money Flow = Typical Price * Volume
 * Money Ratio = Positive Money Flow / Negative Money Flow
 * Money Flow Index = 100 - (100 / (1 + Money Ratio))
 *
 * @param highs high values.
 * @param lows low values.
 * @param closings closing values.
 * @param volumes volume values.
 * @param config configuration.
 * @return money flow index values.
 */
declare function mfi(highs: number[], lows: number[], closings: number[], volumes: number[], config?: MFIConfig): number[];
export { mfi };
export { mfi as moneyFlowIndex };

/**
 * Optional configuration of MFI parameters.
 */
export declare interface MFIConfig {
    period?: number;
}

/**
 * The default configuration of MFI.
 */
export declare const MFIDefaultConfig: Required<MFIConfig>;

/**
 * Money flow index strategy.
 *
 * @param asset asset object.
 * @param config configuration.
 * @return strategy actions.
 */
declare function mfiStrategy(asset: Asset, config?: MFIConfig): Action[];
export { mfiStrategy };
export { mfiStrategy as moneyFlowIndexStrategy };

/**
 * The Mass Index (MI) uses the high-low range to identify trend reversals
 * based on range expansions.
 *
 * Singe EMA = EMA(9, Highs - Lows)
 * Double EMA = EMA(9, Single EMA)
 * Ratio = Single EMA / Double EMA
 * MI = Sum(25, Ratio)
 *
 * @param highs high values.
 * @param lows low values.
 * @param config configuration.
 * @returns mi values.
 */
declare function mi(highs: number[], lows: number[], config?: MIConfig): number[];
export { mi as massIndex };
export { mi };

/**
 * Optional configuration of MI parameters.
 */
export declare interface MIConfig {
    emaPeriod?: number;
    miPeriod?: number;
}

/**
 * The default configuration of MI.
 */
export declare const MIDefaultConfig: Required<MIConfig>;

/**
 * Moving max for the given period.
 * @param values values array.
 * @param config configuration.
 * @return moving max.
 */
declare function mmax(values: number[], config?: MMaxConfig): number[];
export { mmax };
export { mmax as movingMax };

/**
 * Optional configuration of MMax parameters.
 */
export declare interface MMaxConfig {
    period?: number;
}

/**
 * The default configuration of MMax.
 */
export declare const MMaxDefaultConfig: Required<MMaxConfig>;

/**
 * Moving min for the given period.
 * @param values values array.
 * @param config configuration.
 * @return moving min.
 */
declare function mmin(values: number[], config?: MMinConfig): number[];
export { mmin };
export { mmin as movingMin };

/**
 * Optional configuration of MMin parameters.
 */
export declare interface MMinConfig {
    period?: number;
}

/**
 * The default configuration of MMin.
 */
export declare const MMinDefaultConfig: Required<MMinConfig>;

/**
 * Moving least square over a period.
 *
 * y = mx + b
 * b = y-intercept
 * y = slope
 *
 * m = (n * sumXY - sumX * sumY) / (n * sumX2 - sumX * sumX)
 * b = (sumY - m * sumX) / n
 *
 * @param period window period.
 * @param x x values.
 * @param y y values.
 * @return moving least square result.
 */
export declare function movingLeastSquare(period: number, x: number[], y: number[]): MovingLeastSquareResult;

/**
 * Moving least square result.
 */
export declare interface MovingLeastSquareResult {
    m: number[];
    b: number[];
}

/**
 * Moving linear regression using least square.
 *
 * y = mx + b
 *
 * @param period window period.
 * @param x x values.
 * @param y y values.
 * @return regression values.
 */
export declare function movingLinearRegressionUsingLeastSquare(period: number, x: number[], y: number[]): number[];

/**
 * Moving strandard deviation function.
 *
 * @param values value array.
 * @param config configuration.
 * @return std values.
 */
declare function mstd(values: number[], config?: MSTDConfig): number[];
export { mstd as movingStandardDeviation };
export { mstd };

/**
 * Optional configuration of MSTD parameters.
 */
export declare interface MSTDConfig {
    period?: number;
}

/**
 * The default configuration of MSTD.
 */
export declare const MSTDDefaultConfig: Required<MSTDConfig>;

/**
 * Moving sum of the given values.
 * @param values values array.
 * @param config configuration.
 * @return sum values.
 */
declare function msum(values: number[], config?: MSumConfig): number[];
export { msum as movingSum };
export { msum };

/**
 * Optional configuration of moving sum parameters.
 */
export declare interface MSumConfig {
    period?: number;
}

/**
 * The default configuration of moving sum.
 */
export declare const MSumDefaultConfig: Required<MSumConfig>;

/**
 * Multiply values1 by values2.
 * @param values1 values one.
 * @param values2 values two.
 * @return result array.
 */
export declare function multiply(values1: number[], values2: number[]): number[];

/**
 * Multiply values by n.
 * @param n multiply value.
 * @param values values array.
 * @return result array.
 */
export declare function multiplyBy(n: number, values: number[]): number[];

/**
 * New asset with length.
 *
 * @param length asset length.
 * @return asset object.
 */
export declare function newAssetWithLength(length: number): Asset;

/**
 * Numeric range.
 */
export declare class NumRange {
    private min;
    private max;
    /**
     * Constructor.
     * @param min min value.
     * @param max max value.
     */
    constructor(min: number, max: number);
    /**
     * Gets the min value.
     * @return min value.
     */
    getMin(): number;
    /**
     * Gets the max value.
     * @return max value.
     */
    getMax(): number;
    /**
     * Calculates the span of the range.
     * @return span value.
     */
    span(): number;
    /**
     * Merge function merges the given ranges.
     * @param ranges range objects.
     * @return merged ranges.
     */
    static merge(ranges: NumRange[]): NumRange;
    /**
     * From function returns the range of the values.
     * @param values values array.
     * @return range of the values.
     */
    static from(values: number[]): NumRange;
}

/**
 * Numeric scaler.
 */
export declare class NumScaler {
    private fromDelta;
    private toDelta;
    private multiplier;
    /**
     * Constructor.
     * @param from from range.
     * @param to to range.
     */
    constructor(from: NumRange, to: NumRange);
    /**
     * Scales the given number.
     * @param n current value.
     * @return scaled value.
     */
    scale(n: number): number;
    /**
     * Descales the given number.
     * @param n scaled value.
     * @return descaled value.
     */
    descale(n: number): number;
}

/**
 * The Negative Volume Index (NVI) is a cumulative indicator using
 * the change in volume to decide when the smart money is active.
 *
 * If Volume is greather than Previous Volume:
 *
 *   NVI = Previous NVI
 *
 * Otherwise:
 *
 *   NVI = Previous NVI + (((Closing - Previous Closing) / Previous Closing) * Previous NVI)
 *
 * @param closings closing values.
 * @param volumes volume values.,
 * @param config configuration.
 * @returns nvi values.
 */
declare function nvi(closings: number[], volumes: number[], config?: NVIConfig): number[];
export { nvi as negativeVolumeIndex };
export { nvi };

/**
 * Optional configuration of NVI parameters.
 */
export declare interface NVIConfig {
    start?: number;
    period?: number;
}

/**
 * The default configuration of NVI.
 */
export declare const NVIDefaultConfig: Required<NVIConfig>;

/**
 * The negative volume index strategy uses the nvi values that are generated by
 * the Negative Volume Index (NVI) indicator function to provide a BUY action
 * when nvi is less than its 255-period EMA, and a SELL action when it is
 * greather than its 255-period EMA, otherwise a HOLD action.
 *
 * @param asset asset object.
 * @param config configuration.
 * @returns strategy actions.
 */
declare function nviStrategy(asset: Asset, config?: NVIConfig): Action[];
export { nviStrategy as negativeVolumeIndexStrategy };
export { nviStrategy };

/**
 * On-Balance Volume (OBV). It is a technical trading momentum indicator that
 * uses volume flow to predict changes in stock price.
 *
 *                   volume, if Closing > Closing-Prev
 * OBV = OBV-Prev +       0, if Closing = Closing-Prev
 *                  -volume, if Closing < Closing-Prev
 *
 * @param closings closing values.
 * @param volumes volume values.
 * @return obv values.
 */
declare function obv(closings: number[], volumes: number[]): number[];
export { obv };
export { obv as onBalanceVolume };

/**
 * ProjectionOscillator calculates the Projection Oscillator (PO). The PO
 * uses the linear regression slope, along with highs and lows.
 *
 * Period defines the moving window to calculates the PO, and the smooth
 * period defines the moving windows to take EMA of PO.
 *
 * PL = Min(period, (high + MLS(period, x, high)))
 * PU = Max(period, (low + MLS(period, x, low)))
 * PO = 100 * (Closing - PL) / (PU - PL)
 * SPO = EMA(smooth, PO)
 *
 * @param highs high values.
 * @param lows low values.
 * @param closings closing values.
 * @param config configuration.
 * @return projection oscillator.
 */
declare function po(highs: number[], lows: number[], closings: number[], config?: POConfig): POResult;
export { po };
export { po as projectionOscillator };

/**
 * Optional configuration of PO parameters.
 */
export declare interface POConfig {
    period?: number;
    smooth?: number;
}

/**
 * The default configuration of PO.
 */
export declare const PODefaultConfig: Required<POConfig>;

/**
 * Projection oscillator result object.
 */
export declare interface POResult {
    poResult: number[];
    spoResult: number[];
}

/**
 * Projection oscillator strategy function.
 *
 * @param asset asset object.
 * @param config configuration.
 * @return strategy actions.
 */
declare function poStrategy(asset: Asset, config?: POConfig): Action[];
export { poStrategy };
export { poStrategy as projectionOscillatorStrategy };

/**
 * Power of the given bases to the exponent.
 *
 * @param bases base values.
 * @param exponent exponent value.
 * @return power values.
 */
export declare function pow(bases: number[], exponent: number): number[];

/**
 * Percentage Price Oscillator (PPO). It is a momentum oscillator for the price.
 * It is used to indicate the ups and downs based on the price. A breakout is
 * confirmed when PPO is positive.
 *
 * PVO = ((EMA(fastPeriod, prices) - EMA(slowPeriod, prices)) / EMA(longPeriod, prices)) * 100
 * Signal = EMA(9, PVO)
 * Histogram = PVO - Signal
 *
 * @param prices price values.
 * @param config configuration.
 * @returns oscillator result.
 */
declare function ppo(prices: number[], config?: PPOConfig): PPOResult;
export { ppo as percentagePriceOscillator };
export { ppo };

/**
 * Optional configuration of PPO parameters.
 */
export declare interface PPOConfig {
    fast?: number;
    slow?: number;
    signal?: number;
}

/**
 * The default configuration of PPO.
 */
export declare const PPODefaultConfig: Required<PPOConfig>;

/**
 * Percentage price oscillator result.
 */
export declare interface PPOResult {
    ppoResult: number[];
    signal: number[];
    histogram: number[];
}

/**
 * Parabolic SAR. It is a popular technical indicator for identifying the trend
 * and as a trailing stop.
 *
 * PSAR = PSAR[i - 1] - ((PSAR[i - 1] - EP) * AF)
 *
 * If the trend is Falling:
 *  - PSAR is the maximum of PSAR or the previous two high values.
 *  - If the current high is greather than or equals to PSAR, use EP.
 *
 * If the trend is Rising:
 *  - PSAR is the minimum of PSAR or the previous two low values.
 *  - If the current low is less than or equals to PSAR, use EP.
 *
 * If PSAR is greater than the closing, trend is falling, and the EP
 * is set to the minimum of EP or the low.
 *
 * If PSAR is lower than or equals to the closing, trend is rising, and the EP
 * is set to the maximum of EP or the high.
 *
 * If the trend is the same, and AF is less than 0.20, increment it by 0.02.
 * If the trend is not the same, set AF to 0.02.
 *
 * Based on video https://www.youtube.com/watch?v=MuEpGBAH7pw&t=0s.
 *
 * @param highs high values.
 * @param lows low values.
 * @param closings closing values.
 * @param config configuration.
 * @return psar result.
 */
declare function psar(highs: number[], lows: number[], closings: number[], config?: PSARConfig): PSARResult;
export { psar as parabolicSAR };
export { psar };

/**
 * Optional configuration of parabolic SAR parameters.
 */
export declare interface PSARConfig {
    step?: number;
    max?: number;
}

/**
 * The default configuration of parabolic SAR.
 */
export declare const PSARDefaultConfig: Required<PSARConfig>;

/**
 * Parabolic SAR result object.
 */
export declare interface PSARResult {
    trends: Trend[];
    psarResult: number[];
}

/**
 * Parabolic SAR strategy function.
 *
 * @param asset asset object.
 * @param config configuration.
 * @return strategy actions.
 */
declare function psarStrategy(asset: Asset, config?: PSARConfig): Action[];
export { psarStrategy as parabolicSARStrategy };
export { psarStrategy };

/**
 * Percentage Volume Oscillator (PVO). It is a momentum oscillator for the volume.
 * It is used to indicate the ups and downs based on the volume. A breakout is
 * confirmed when PVO is positive.
 *
 * PVO = ((EMA(fastPeriod, volumes) - EMA(slowPeriod, volumes)) / EMA(longPeriod, volumes)) * 100
 * Signal = EMA(9, PVO)
 * Histogram = PVO - Signal
 *
 * @param volumes volume values.
 * @param config configuration.
 * @returns oscillator result.
 */
declare function pvo(volumes: number[], config?: PVOConfig): PVOResult;
export { pvo as percentageVolumeOscillator };
export { pvo };

/**
 * Optional configuration of PVO parameters.
 */
export declare interface PVOConfig {
    fast?: number;
    slow?: number;
    signal?: number;
}

/**
 * The default configuration of PVO.
 */
export declare const PVODefaultConfig: Required<PVOConfig>;

/**
 * Percentage volume oscillator result.
 */
export declare interface PVOResult {
    pvoResult: number[];
    signal: number[];
    histogram: number[];
}

/**
 * The Qstick function calculates the ratio of recent up and down bars.
 *
 * QS = Sma(Closing - Opening)
 *
 * @param openings openinig values.
 * @param closings closing values.
 * @param config configuration.
 * @return qstick values.
 */
export declare function qstick(openings: number[], closings: number[], config?: QstickConfig): number[];

/**
 * Optional configuration of Qstick parameters.
 */
export declare interface QstickConfig {
    period?: number;
}

/**
 * The default configuration of Qstick.
 */
export declare const QstickDefaultConfig: Required<QstickConfig>;

/**
 * Reverses the given actions.
 * @param actions strategy actions.
 * @return reversed actions.
 */
export declare function reverseActions(actions: Action[]): Action[];

/**
 * Rolling moving average (RMA).
 *
 * R[0] to R[p-1] is SMA(values)
 * R[p] and after is R[i] = ((R[i-1]*(p-1)) + v[i]) / p
 *
 * @param values values array.
 * @param config configuration.
 * @returns RMA values.
 */
declare function rma(values: number[], config?: RMAConfig): number[];
export { rma };
export { rma as rollingMovingAverage };

/**
 * Optional configuration of RMA parameters.
 */
export declare interface RMAConfig {
    period?: number;
}

/**
 * The default configuration of RMA.
 */
export declare const RMADefaultConfig: Required<RMAConfig>;

/**
 * Price Rate of Change (ROC).
 *
 * ROC[i] = 0 when i < period
 * ROC[i] = (close[i] / close[i-period] - 1) * 100 when i >= period
 *
 * @param values values array.
 * @return ROC values.
 */
declare function roc(values: number[], config?: ROCConfig): number[];
export { roc as priceRateOfChange };
export { roc };

/**
 * Optional configuration of ROC parameters.
 */
export declare interface ROCConfig {
    period?: number;
}

/**
 * The default configuration of ROC.
 */
export declare const ROCDefaultConfig: Required<ROCConfig>;

/**
 * Rounds the value to given number of digits.
 * @param digits digits number.
 * @param value numeric value.
 * @return rounded value.
 */
export declare function roundDigits(digits: number, value: number): number;

/**
 * Rounds the values to given number of digits.
 * @param digits digits number.
 * @param values values array.
 * @return rounded values.
 */
export declare function roundDigitsAll(digits: number, values: number[]): number[];

/**
 * Relative Strength Index (RSI). It is a momentum indicator that measures the magnitude of
 * recent price changes to evaluate overbought and oversold conditions
 * using the given window period.
 *
 * RS = Average Gain / Average Loss
 * RSI = 100 - (100 / (1 + RS))
 *
 * @param closings closing values.
 * @param config configuration.
 * @return rsi values.
 */
declare function rsi(closings: number[], config?: RSIConfig): number[];
export { rsi as relativeStrengthIndex };
export { rsi };

/**
 * RSI 2. When 2-period RSI moves below 10, it is considered deeply oversold,
 * and the other way around when moves above 90.
 *
 * @param asset asset object.
 * @returns strategy actions.
 */
export declare function rsi2Strategy(asset: Asset): Action[];

/**
 * Optional configuration of RSI parameters.
 */
export declare interface RSIConfig {
    period?: number;
}

/**
 * The default configuration of RSI.
 */
export declare const RSIDefaultConfig: Required<RSIConfig>;

/**
 * Shift values left by given amount and fill with value.
 * @param n shift amount.
 * @param fill fill value.
 * @param values values array.
 * @returns shifted and filled values.
 */
export declare function shiftLeftAndFillBy(n: number, fill: number, values: number[]): number[];

/**
 * Shifts values left by given amount.
 * @param n shift amount.
 * @param values values array.
 * @return shifted values.
 */
export declare function shiftLeftBy(n: number, values: number[]): number[];

/**
 * Shift values right by given amount and fill with value.
 * @param n shift amount.
 * @param fill fill value.
 * @param values values array.
 * @returns shifted and filled values.
 */
export declare function shiftRightAndFillBy(n: number, fill: number, values: number[]): number[];

/**
 * Shifts values right by given amount.
 * @param n shift amount.
 * @param values values array.
 * @return shifted values.
 */
export declare function shiftRightBy(n: number, values: number[]): number[];

/**
 * Since value is changed.
 * @param values values array.
 * @return since changed.
 */
export declare function since(values: number[]): number[];

/**
 * Simple moving average (SMA).
 * @param values values array.
 * @param config configuration.
 * @return SMA values.
 */
declare function sma(values: number[], config?: SMAConfig): number[];
export { sma as simpleMovingAverage };
export { sma };

/**
 * Optional configuration of SMA parameters.
 */
export declare interface SMAConfig {
    period?: number;
}

/**
 * The default configuration of SMA.
 */
export declare const SMADefaultConfig: Required<SMAConfig>;

/**
 * Sorts the company results.
 *
 * @param companyResults company results.
 * @param sortBy sort by.
 * @param ascending toggle.
 * @return sorted results.
 */
export declare function sortCompanyResults(companyResults: CompanyResult[], sortBy: CompanyResultSortBy, ascending: boolean): CompanyResult[];

/**
 * Sorts the strategy stats.
 *
 * @param strategyStats strategy stats.
 * @param sortBy sort by.
 * @param ascending ascending toggle.
 * @return sorted stats.
 */
export declare function sortStrategyStats(strategyStats: StrategyStats[], sortBy: StrategyStatsSortBy, ascending: boolean): StrategyStats[];

/**
 * Square roots of values.
 * @param values value array.
 * @return square roots.
 */
export declare function sqrt(values: number[]): number[];

/**
 * Stochastic Oscillator. It is a momentum indicator that shows the
 * location of the closing relative to high-low range over a
 * set number of periods.
 *
 * K = (Closing - Lowest Low) / (Highest High - Lowest Low) * 100
 * D = 3-Period SMA of K
 *
 * @param highs high values.
 * @param lows low values.
 * @param closings closing values.
 * @param config configuration.
 * @return stochastic oscillator result object.
 */
declare function stoch(highs: number[], lows: number[], closings: number[], config?: StochConfig): StochResult;
export { stoch };
export { stoch as stochasticOscillator };

/**
 * Optional configuration of stochastic oscillator parameters.
 */
export declare interface StochConfig {
    kPeriod?: number;
    dPeriod?: number;
}

/**
 * The default configuration of stochastic oscillator.
 */
export declare const StochDefaultConfig: Required<StochConfig>;

/**
 * Stochastic oscillator result object.
 */
export declare interface StochResult {
    k: number[];
    d: number[];
}

/**
 * Stochastic oscillator strategy function.
 *
 * @param asset asset object.
 * @param config configuration.
 * @return strategy actions.
 */
declare function stochStrategy(asset: Asset, config?: StochConfig): Action[];
export { stochStrategy };
export { stochStrategy as stochasticOscillatorStrategy };

/**
 * Strategy infos.
 */
export declare const STRATEGY_INFOS: StrategyInfo[];

/**
 * Strategy function.
 */
export declare type StrategyFunction = (asset: Asset) => Action[];

/**
 * Strategy info.
 */
export declare interface StrategyInfo {
    name: string;
    strategy: StrategyFunction;
}

/**
 * Strategy result.
 */
export declare interface StrategyResult {
    info: StrategyInfo;
    gain: number;
    lastAction: Action;
}

/**
 * Strategy stats.
 */
export declare interface StrategyStats {
    strategyInfo: StrategyInfo;
    score: number;
    minGain: number;
    maxGain: number;
    averageGain: number;
}

/**
 * Strategy stats sort by.
 */
export declare enum StrategyStatsSortBy {
    STRATEGY = 0,
    SCORE = 1,
    MIN = 2,
    MAX = 3,
    AVERAGE = 4,
}

/**
 * Subtracts values2 from values1.
 * @param values1 values one.
 * @param values2 values two.
 * @return result array.
 */
export declare function subtract(values1: number[], values2: number[]): number[];

/**
 * Subtractes n from values.
 * @param n subtract value.
 * @param values values array.
 * @return result array.
 */
export declare function subtractBy(n: number, values: number[]): number[];

/**
 * Tema calculates the Triple Exponential Moving Average (TEMA).
 *
 * TEMA = (3 * EMA1) - (3 * EMA2) + EMA3
 * EMA1 = EMA(values)
 * EMA2 = EMA(EMA1)
 * EMA3 = EMA(EMA2)
 *
 * @param period window period.
 * @param values values array.
 * @return tema values.
 */
declare function tema(values: number[], config?: TEMAConfig): number[];
export { tema };
export { tema as tripleExponentialMovingAverage };

/**
 * Optional configuration of TEMA parameters.
 */
export declare interface TEMAConfig {
    period?: number;
}

/**
 * The default configuration of TEMA.
 */
export declare const TEMADefaultConfig: Required<TEMAConfig>;

/**
 * To ISO date string.
 * @param date date object.
 * @return ISO date.
 */
export declare function toISODateString(date: Date): string;

/**
 * ToMonthAndDay function returns string representation of
 * the date as month and day.
 * @param date date boject.
 * @return month and day string.
 */
export declare function toMonthAndDay(date: Date): string;

/**
 * True Range (TR).
 *
 * TR = Max((High - Low), Abs(High - Closing[-1]), Abs(Low - Closing[-1]))
 *
 * @param period window period.
 * @param highs high values.
 * @param lows low values.
 * @param closings closing values.
 * @return tr values.
 */
declare function tr(highs: number[], lows: number[], closings: number[]): number[];
export { tr };
export { tr as trueRange };

/**
 * Transpose of given values.
 * @param values values arrays.
 * @return transposed values.
 */
export declare function transpose(...values: number[][]): number[][];

/**
 * Indicator trend.
 */
export declare enum Trend {
    FALLING = -1,
    STABLE = 0,
    RISING = 1,
}

/**
 * Trima function calculates the Triangular Moving Average (TRIMA).
 *
 * If period is even:
 *   TRIMA = SMA(period / 2, SMA((period / 2) + 1, values))
 * If period is odd:
 *   TRIMA = SMA((period + 1) / 2, SMA((period + 1) / 2, values))
 *
 * @param values values array.
 * @param config configuration.
 * @return trima values.
 */
declare function trima(values: number[], config?: TRIMAConfig): number[];
export { trima as triangularMovingAverage };
export { trima };

/**
 * Optional configuration of TRIMA parameters.
 */
export declare interface TRIMAConfig {
    period?: number;
}

/**
 * The default configuration of TRIMA.
 */
export declare const TRIMADefaultConfig: Required<TRIMAConfig>;

/**
 * Triple Exponential Average (TRIX) indicator is an oscillator used to
 * identify oversold and overbought markets, and it can also be used
 * as a momentum indicator. Like many oscillators, TRIX oscillates
 * around a zero line.
 *
 * EMA1 = EMA(period, values)
 * EMA2 = EMA(period, EMA1)
 * EMA3 = EMA(period, EMA2)
 * TRIX = (EMA3 - Previous EMA3) / Previous EMA3
 *
 * @param values values array.
 * @param config configuration.
 * @returns trix values.
 */
declare function trix(values: number[], config?: TRIXConfig): number[];
export { trix as tripleExponentialAverage };
export { trix };

/**
 * Optional configuration of TRIX parameters.
 */
export declare interface TRIXConfig {
    period?: number;
}

/**
 * The default configuration of TRIX.
 */
export declare const TRIXDefaultConfig: Required<TRIXConfig>;

/**
 * The Typical Price. It is another approximation of
 * average price for each period and can be used as
 * a filter for moving average systems.
 *
 * TPI = (High + Low + Closing) / 3
 *
 * @param highs high values.
 * @param lows low values.
 * @param closings closing values.
 * @return tpi values.
 */
declare function typprice(highs: number[], lows: number[], closings: number[]): number[];
export { typprice as typicalPrice };
export { typprice };

/**
 * Typical price strategy function.
 *
 * @param asset asset object.
 * @return strategy actions.
 */
declare function typpriceStrategy(asset: Asset): Action[];
export { typpriceStrategy as typicalPriceStrategy };
export { typpriceStrategy };

/**
 * The Ulcer Index (UI) measures downside risk. The index increases in value
 * as the price moves farther away from a recent high and falls as the price
 * rises to new highs.
 *
 * High Closings = Max(period, Closings)
 * Percentage Drawdown = 100 * ((Closings - High Closings) / High Closings)
 * Squared Average = Sma(period, Percent Drawdown * Percent Drawdown)
 * Ulcer Index = Sqrt(Squared Average)
 *
 * @param closings closing values.
 * @param config configuration.
 * @returns ui values.
 */
declare function ui(closings: number[], config?: UIConfig): number[];
export { ui };
export { ui as ulcerIndex };

/**
 * Optional configuration of UI parameters.
 */
export declare interface UIConfig {
    period?: number;
}

/**
 * The default configuration of UI.
 */
export declare const UIDefaultConfig: Required<UIConfig>;

/**
 * Vortex Indicator. It provides two oscillators that capture positive and
 * negative trend movement. A bullish signal triggers when the positive
 * trend indicator crosses above the negative trend indicator or a key
 * level. A bearish signal triggers when the negative trend indicator
 * crosses above the positive trend indicator or a key level.
 *
 * +VM = Abs(Current High - Prior Low)
 * -VM = Abs(Current Low - Prior High)
 *
 * +VM14 = 14-Period Sum of +VM
 * -VM14 = 14-Period Sum of -VM
 *
 * TR = Max((High[i]-Low[i]), Abs(High[i]-Closing[i-1]), Abs(Low[i]-Closing[i-1]))
 * TR14 = 14-Period Sum of TR
 *
 * +VI14 = +VM14 / TR14
 * -VI14 = -VM14 / TR14
 *
 * Based on https://school.stockcharts.com/doku.php?id=technical_indicators:vortex_indicator
 *
 * @param highs high values.
 * @param lows low values.
 * @param closings closing values.
 * @param config configuration.
 * @return vortex result.
 */
export declare function vortex(highs: number[], lows: number[], closings: number[], config?: VortexConfig): VortexResult;

/**
 * Optional configuration of vortex parameters.
 */
export declare interface VortexConfig {
    period?: number;
}

/**
 * The default configuration of vortex.
 */
export declare const VortexDefaultConfig: Required<VortexConfig>;

/**
 * Vortex result.
 */
export declare interface VortexResult {
    plus: number[];
    minus: number[];
}

/**
 * Vortex strategy.
 * @param asset asset object.
 * @param config configuration.
 * @return strategy actions.
 */
export declare function vortexStrategy(asset: Asset, config?: VortexConfig): Action[];

/**
 * The Volume Price Trend (VPT) provides a correlation between the volume and
 * the price.
 *
 * VPT = Previous VPT + (Volume * (Current Closing - Previous Closing) / Previous Closing)
 *
 * @param closings closing values.
 * @param volumes volume values.
 * @returns volume price trend values.
 */
declare function vpt(closings: number[], volumes: number[]): number[];
export { vpt as volumePriceTrend };
export { vpt };

/**
 * The Volume Weighted Average Price (VWAP) provides the average price
 * the asset has traded.
 *
 * VWAP = Sum(Closing * Volume) / Sum(Volume)
 *
 * @param closings closing values.
 * @param volumes volume values.
 * @param config configuration.
 * @returns vwap values.
 */
declare function vwap(closings: number[], volumes: number[], config?: VWAPConfig): number[];
export { vwap as volumeWeightedAveragePrice };
export { vwap };

/**
 * Optional configuration of VWAP parameters.
 */
export declare interface VWAPConfig {
    period?: number;
}

/**
 * The default configuration of VWAP.
 */
export declare const VWAPDefaultConfig: Required<VWAPConfig>;

/**
 * Volume weighted average price strategy uses the values that are generated
 * by the Volume Weighted Average Price (VWAP) indicator function to provide
 * a BUY action when the closing is below the VWAP, and a SELL action when
 * the closing is below the VWAP, a HOLD action otherwise.
 *
 * @param asset asset object.
 * @param config configuration.
 * @returns strategy actions.
 */
declare function vwapStrategy(asset: Asset, config?: VWAPConfig): Action[];
export { vwapStrategy as volumeWeightedAveragePriceStrategy };
export { vwapStrategy };

/**
 * The vwma function calculates the Volume Weighted Moving Average (VWMA)
 * averaging the price data with an emphasis on volume, meaning areas
 * with higher volume will have a greater weight.
 *
 * VWMA = Sum(Price * Volume) / Sum(Volume) for a given Period.
 *
 * @param closings asset closings.
 * @param volumes asset volumes.
 * @param config configuration.
 * @returns vwma values.
 */
declare function vwma(closings: number[], volumes: number[], config?: VWMAConfig): number[];
export { vwma as volumeWeightedMovingAverage };
export { vwma };

/**
 * Optional configuration of VWMA parameters.
 */
export declare interface VWMAConfig {
    period?: number;
}

/**
 * The default configuration of VWMA.
 */
export declare const VWMADefaultConfig: Required<VWMAConfig>;

/**
 * The vwmaStrategy function uses SMA and VWMA indicators to provide
 * a BUY action when VWMA is above SMA, and a SELL signal when VWMA
 * is below SMA, a HOLD signal otherwse.
 *
 * @param asset asset object.
 * @param config configuration.
 * @returns strategy actions.
 */
declare function vwmaStrategy(asset: Asset, config?: VWMAConfig): Action[];
export { vwmaStrategy as volumeWeightedMovingAverageStrategy };
export { vwmaStrategy };

/**
 * Williams R. Determine overbought and oversold.
 *
 * WR = (Highest High - Closing) / (Highest High - Lowest Low) * -100.
 *
 * Buy when -80 and below. Sell when -20 and above.
 *
 * @param highs high values.
 * @param lows low values.
 * @param closings closing values.
 * @param config configuration.
 * @return wr values.
 */
declare function willr(highs: number[], lows: number[], closings: number[], config?: WillrConfig): number[];
export { willr as williamsR };
export { willr };

/**
 * Optional configuration of Williams R parameters.
 */
export declare interface WillrConfig {
    period?: number;
}

/**
 * The default configuration of Williams R.
 */
export declare const WillrDefaultConfig: Required<WillrConfig>;

/**
 * Williams R strategy function.
 *
 * @param asset asset object.
 * @param config configuration.
 * @return strategy actions.
 */
declare function willRStrategy(asset: Asset, config?: WillrConfig): Action[];
export { willRStrategy };
export { willRStrategy as williamsRStrategy };

export {};
