import { addMonths, format } from "date-fns";
import { DCA_AMOUNT_USD } from "./constants";
import type { Transaction, PortfolioSnapshot, PredictionPoint, SummaryStats } from "./types";

export function buildPortfolioSnapshots(
  transactions: Transaction[],
  currentPrice: number
): PortfolioSnapshot[] {
  const sorted = [...transactions].sort(
    (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
  );

  let cumulativeBtc = 0;
  let cumulativePrincipal = 0;
  const snapshots: PortfolioSnapshot[] = [];

  for (const tx of sorted) {
    cumulativeBtc += tx.amountBtc;
    cumulativePrincipal += tx.usdValue;

    snapshots.push({
      date: tx.date,
      principalUsd: cumulativePrincipal,
      portfolioValueUsd: cumulativeBtc * tx.priceAtDate,
    });
  }

  // Add today's snapshot
  snapshots.push({
    date: new Date().toISOString().split("T")[0],
    principalUsd: cumulativePrincipal,
    portfolioValueUsd: cumulativeBtc * currentPrice,
  });

  return snapshots;
}

export function buildPredictions(
  totalBtc: number,
  totalPrincipal: number,
  currentPrice: number
): PredictionPoint[] {
  const now = new Date();
  const points: PredictionPoint[] = [];

  // Biweekly = ~2 buys per month
  const buysPerMonth = 2;
  let cumulativeBtc150k = totalBtc;
  let cumulativeBtc250k = totalBtc;
  let cumulativePrincipal = totalPrincipal;

  for (let i = 0; i <= 24; i++) {
    const targetDate = addMonths(now, i);
    const price150k = currentPrice + (150_000 - currentPrice) * (i / 24);
    const price250k = currentPrice + (250_000 - currentPrice) * (i / 24);

    if (i > 0) {
      // Each month: 2 biweekly buys of $199 at that month's interpolated price
      const newBtc150k = (DCA_AMOUNT_USD * buysPerMonth) / price150k;
      const newBtc250k = (DCA_AMOUNT_USD * buysPerMonth) / price250k;
      cumulativeBtc150k += newBtc150k;
      cumulativeBtc250k += newBtc250k;
      cumulativePrincipal += DCA_AMOUNT_USD * buysPerMonth;
    }

    points.push({
      month: i,
      date: format(targetDate, "MMM yyyy"),
      value150k: cumulativeBtc150k * price150k,
      value250k: cumulativeBtc250k * price250k,
      principal: cumulativePrincipal,
    });
  }

  return points;
}

export function calculateSummaryStats(
  transactions: Transaction[],
  currentPrice: number
): SummaryStats {
  const totalBtc = transactions.reduce((sum, tx) => sum + tx.amountBtc, 0);
  const totalInvested = transactions.reduce((sum, tx) => sum + tx.usdValue, 0);
  const currentValue = totalBtc * currentPrice;
  const returnUsd = currentValue - totalInvested;
  const returnPercent = totalInvested > 0 ? (returnUsd / totalInvested) * 100 : 0;

  return { totalBtc, totalInvested, currentValue, returnUsd, returnPercent };
}
