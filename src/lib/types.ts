export interface Transaction {
  txid: string;
  date: string;
  blockTime: number;
  amountSats: number;
  amountBtc: number;
  priceAtDate: number;
  usdValue: number;
}

export interface PortfolioSnapshot {
  date: string;
  principalUsd: number;
  portfolioValueUsd: number;
}

export interface PredictionPoint {
  month: number;
  date: string;
  value150k: number;
  value250k: number;
  principal: number;
}

export interface SummaryStats {
  totalBtc: number;
  totalInvested: number;
  currentValue: number;
  returnUsd: number;
  returnPercent: number;
}
