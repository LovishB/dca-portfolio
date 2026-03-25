"use client";

import type { SummaryStats } from "@/lib/types";
import { formatBtc, formatUsd } from "@/lib/utils";

interface SummaryCardsProps {
  summary: SummaryStats;
}

interface StatCardProps {
  label: string;
  value: string;
  subValue?: string;
  accent?: "green" | "red" | "bitcoin" | "blue";
  stagger: number;
}

function StatCard({ label, value, subValue, accent, stagger }: StatCardProps) {
  const accentColors = {
    green: { color: "var(--accent-green)", bg: "var(--accent-green-bg)" },
    red: { color: "#dc2626", bg: "rgba(220,38,38,0.06)" },
    bitcoin: { color: "var(--accent-bitcoin)", bg: "var(--accent-bitcoin-dim)" },
    blue: { color: "var(--accent-blue)", bg: "var(--accent-blue-bg)" },
  };

  const accentStyle = accent ? accentColors[accent] : null;

  return (
    <div
      className={`dca-card animate-fade-in-up stagger-${stagger}`}
      style={{ padding: "16px 14px" }}
    >
      <p className="label-uppercase" style={{ marginBottom: "10px" }}>
        {label}
      </p>
      <p
        className="stat-number"
        style={accentStyle ? { color: accentStyle.color } : undefined}
      >
        {value}
      </p>
      {subValue && (
        <p
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "12px",
            fontWeight: 500,
            marginTop: "4px",
            color: accentStyle ? accentStyle.color : "var(--text-muted)",
            ...(accentStyle
              ? {
                  display: "inline-block",
                  background: accentStyle.bg,
                  padding: "2px 8px",
                  borderRadius: "3px",
                }
              : {}),
          }}
        >
          {subValue}
        </p>
      )}
    </div>
  );
}

export function SummaryCards({ summary }: SummaryCardsProps) {
  const isPositive = summary.returnUsd >= 0;

  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
      <StatCard
        label="Total BTC"
        value={formatBtc(summary.totalBtc)}
        accent="bitcoin"
        stagger={1}
      />
      <StatCard
        label="Total Invested"
        value={formatUsd(summary.totalInvested)}
        stagger={2}
      />
      <StatCard
        label="Current Value"
        value={formatUsd(summary.currentValue)}
        accent="blue"
        stagger={3}
      />
      <StatCard
        label="Total Return"
        value={`${isPositive ? "+" : ""}${formatUsd(summary.returnUsd)}`}
        subValue={`${isPositive ? "+" : ""}${summary.returnPercent.toFixed(2)}%`}
        accent={isPositive ? "green" : "red"}
        stagger={4}
      />
    </div>
  );
}
