"use client";

import type { Transaction } from "@/lib/types";
import { formatBtc, formatUsd, formatDate } from "@/lib/utils";

interface TradesTableProps {
  transactions: Transaction[];
}

export function TradesTable({ transactions }: TradesTableProps) {
  const sorted = [...transactions].sort((a, b) => b.blockTime - a.blockTime);

  return (
    <div className="dca-card animate-fade-in-up stagger-5" style={{ padding: 0, overflow: "hidden" }}>
      <div style={{ padding: "20px 22px 0 22px" }}>
        <h2 className="card-header-accent" style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: "14px",
          fontWeight: 600,
          color: "var(--text-primary)",
        }}>
          DCA Trades
        </h2>
      </div>
      <div style={{ padding: "16px 0 0 0", overflowX: "auto" }}>
        <table className="dca-table" style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              <th style={{ textAlign: "left" }}>Date</th>
              <th style={{ textAlign: "right" }}>Amount (BTC)</th>
              <th style={{ textAlign: "right" }}>BTC Price</th>
              <th style={{ textAlign: "right" }}>USD Value</th>
            </tr>
          </thead>
          <tbody>
            {sorted.length === 0 ? (
              <tr>
                <td
                  colSpan={4}
                  style={{
                    textAlign: "center",
                    color: "var(--text-muted)",
                    fontFamily: "'DM Sans', sans-serif",
                    padding: "32px 16px",
                  }}
                >
                  No transactions found
                </td>
              </tr>
            ) : (
              sorted.map((tx) => (
                <tr key={tx.txid}>
                  <td style={{ textAlign: "left" }}>{formatDate(tx.date)}</td>
                  <td style={{ textAlign: "right" }}>{formatBtc(tx.amountBtc)}</td>
                  <td style={{ textAlign: "right" }}>{formatUsd(tx.priceAtDate)}</td>
                  <td style={{ textAlign: "right", color: "var(--accent-green)", fontWeight: 600 }}>
                    {formatUsd(tx.usdValue)}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
