export interface Kline {
    openTime: number;
    open: string;
    high: string;
    low: string;
    close: string;
    volume: string;
    closeTime: number;
    quoteAssetVolume: string;
    numberOfTrades: number;
    takerBuyBaseAssetVolume: string;
    takerBuyQuoteAssetVolume:string;
    ignore: string;
}

export interface RsiDataPoint {
    time: number;
    value: number;
}

export interface PriceDataPoint {
    time: number;

    open: number;
    high: number;
    low: number;
    close: number;
    volume: number;
    takerBuyVolume: number;
}

export interface WeeklyLevels {
  pwh: number | null;
  pwl: number | null;
  unsweptHigh: number | null;
  unsweptLow: number | null;
  pwo: number | null;
  pwc: number | null;
}

export interface SymbolData {
    rsi: RsiDataPoint[];
    sma: RsiDataPoint[];
    priceSma: RsiDataPoint[];
    priceSma50?: RsiDataPoint[];
    priceSma100?: RsiDataPoint[];
    stochK: RsiDataPoint[];
    stochD: RsiDataPoint[];
    waveTrend1: RsiDataPoint[];
    waveTrend2: RsiDataPoint[];
    vwap: RsiDataPoint[];
    dailyVwap?: RsiDataPoint[];
    vwapAnchoredHigh?: RsiDataPoint[];
    vwapAnchoredLow?: RsiDataPoint[];
    price: number;
    volume: number;
    klines: PriceDataPoint[];
    weeklyLevels?: WeeklyLevels;
    volumeProfile?: VolumeProfileData;
    volumeProfileFromLow?: VolumeProfileData;
    volumeProfileFromHigh?: VolumeProfileData;
}

export type Timeframe = '5m' | '15m' | '30m' | '1h' | '2h' | '4h' | '8h' | '1d' | '3d' | '1w';

export interface AlertConditions {
    extreme: boolean;
    rsiSmaCross: boolean;
    divergence: boolean;
    stochRecovery: boolean;
    stochCross: boolean;
    priceGoldenPocket: boolean;
    gpReversalVolume: boolean;
    fib786Reversal: boolean;
    breakoutVolume: boolean;
    capitulationVolume: boolean;
    accumulationVolume: boolean;
    liquiditySweepReversal: boolean;
    waveTrendExtreme: boolean;
    stochCrossAboveDailyVwap: boolean;
    vwapReversalStochConfirmation: boolean;
    priceTapPWH: boolean;
    priceTapPWL: boolean;
    highConvictionBuy: boolean;
    highConvictionSell: boolean;
    waveTrendConfluenceBuy: boolean;
    highConvictionBuyNoVolume: boolean;
    priceRejectionAnchoredVwapHigh: boolean;
    priceBounceAnchoredVwapLow: boolean;
    pocRejection: boolean;
    valueAreaEdgeRejection: boolean;
    valueAreaBreakout: boolean;
    pocBounceLowAnchor: boolean;
    pocRejectionHighAnchor: boolean;
    breakoutHighAnchorVAH: boolean;
}

export interface Settings {
    bgColor: string;
    textColor: string;
    cellBgColor: string;
    rsiColor: string;
    smaColor: string;
    rsi50Color: string;
    lineWidth: number;
    stochKColor: string;
    stochDColor: string;
    waveTrend1Color: string;
    waveTrend2Color: string;
    showHeatmapView: boolean;
    showPriceView: boolean;
    showStochView: boolean;
    showWaveTrendView: boolean;
    alertConditions: AlertConditions;
    discordWebhookUrl: string;
}

export type SortOrder = 'default' | 'rsi-asc' | 'rsi-desc' | 'chg-asc' | 'chg-desc' | 'stoch-asc' | 'stoch-desc' | 'waveTrend-asc' | 'waveTrend-desc';

export type DrawingTool = 'brush' | 'trendline';

export interface Drawing {
    tool: DrawingTool;
    points: { x: number; y: number }[];
    color: string;
    size: number;
}

export type Theme = 'light' | 'dark';
export type ViewMode = 'chart' | 'heatmap' | 'price' | 'stoch' | 'waveTrend';
export type ActiveModal = 'rsi' | 'price' | 'stoch' | 'waveTrend' | null;


export interface Notification {
  id: number;
  symbol: string;
  timeframe: Timeframe;
  rsi?: number;
  price?: number;
  type: 'overbought' | 'oversold' | 'bullish-cross' | 'death-cross' | 'bullish-divergence' | 'bearish-divergence' | 'stoch-recovery' | 'stoch-bullish-cross' | 'price-golden-pocket' | 'gp-reversal-volume' | 'fib-786-reversal' | 'breakout-volume' | 'capitulation-volume' | 'accumulation-volume' | 'liquidity-sweep-reversal-bullish' | 'liquidity-sweep-reversal-bearish' | 'wavetrend-buy' | 'wavetrend-sell' | 'stoch-cross-above-daily-vwap' | 'vwap-reversal-stoch-confirmation' | 'price-tap-pwh' | 'price-tap-pwl' | 'high-conviction-buy' | 'high-conviction-sell' | 'wavetrend-confluence-buy' | 'high-conviction-buy-no-volume' | 'price-rejection-vwap-high' | 'price-bounce-vwap-low' | 'poc-rejection-bullish' | 'poc-rejection-bearish' | 'value-area-rejection-bullish' | 'value-area-rejection-bearish' | 'value-area-breakout-bullish' | 'value-area-breakout-bearish' | 'poc-bounce-low-anchor' | 'poc-rejection-high-anchor' | 'breakout-high-anchor-vah';
  read: boolean;
  body?: string;
  value?: number;
}

export interface VolumeProfileData {
    profile: { price: number; volume: number; buyVolume: number; sellVolume: number; }[];
    poc: number;
    vah: number;
    val: number;
    maxVolume: number;
    minPrice: number;
    maxPrice: number;
}