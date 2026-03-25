"use client";

import { usePortfolioData } from "@/hooks/use-portfolio-data";
import { SummaryCards } from "./summary-cards";
import { TradesTable } from "./trades-table";
import { ReturnsChart } from "./returns-chart";
import { PredictionSection } from "./prediction-section";
import { formatUsd } from "@/lib/utils";

function LoadingSkeleton() {
  return (
    <div className="space-y-6">
      <div className="skeleton-warm h-[60px]" />
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="skeleton-warm h-[110px]" />
        ))}
      </div>
      <div className="skeleton-warm h-[440px]" />
      <div className="skeleton-warm h-[440px]" />
      <div className="skeleton-warm h-[440px]" />
    </div>
  );
}

export function Dashboard() {
  const { transactions, summary, snapshots, predictions, currentPrice, isLoading, error } =
    usePortfolioData();

  if (isLoading) {
    return <LoadingSkeleton />;
  }

  if (error) {
    return (
      <div
        className="dca-card animate-fade-in-up"
        style={{ padding: "24px", textAlign: "center" }}
      >
        <p
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "15px",
            fontWeight: 600,
            color: "#dc2626",
            marginBottom: "4px",
          }}
        >
          Failed to load portfolio data
        </p>
        <p
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "13px",
            color: "var(--text-muted)",
          }}
        >
          {error}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <header className="animate-fade-in-up flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-start gap-3">
          <img
            src="https://assets.coingecko.com/coins/images/1/standard/bitcoin.png"
            alt="Bitcoin"
            width={32}
            height={32}
            style={{ marginTop: "2px" }}
          />
          <div>
            <h1
              style={{
                fontFamily: "var(--font-dm-sans), 'DM Sans', sans-serif",
                fontSize: "22px",
                fontWeight: 700,
                color: "var(--text-primary)",
                lineHeight: 1.3,
              }}
            >
              Bitcoin DCA Portfolio
            </h1>
            <p
              style={{
                fontFamily: "var(--font-dm-sans), 'DM Sans', sans-serif",
                fontSize: "13px",
                fontWeight: 400,
                color: "var(--text-secondary)",
                marginTop: "2px",
              }}
            >
              Tracking dollar-cost averaging investments
            </p>
          </div>
        </div>
        <div className="sm:text-right">
          <p className="label-uppercase" style={{ marginBottom: "4px" }}>
            Current BTC Price
          </p>
          <p
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "20px",
              fontWeight: 700,
              letterSpacing: "-0.5px",
              color: "var(--text-primary)",
            }}
          >
            {formatUsd(currentPrice)}
          </p>
        </div>
      </header>
      <SummaryCards summary={summary} />
      <ReturnsChart snapshots={snapshots} />
      <TradesTable transactions={transactions} />
      <PredictionSection
        predictions={predictions}
        totalBtc={summary.totalBtc}
      />
    </div>
  );
}
