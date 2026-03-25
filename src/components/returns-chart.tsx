"use client";

import { useState, useEffect } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import type { PortfolioSnapshot } from "@/lib/types";
import { formatUsd, formatDate } from "@/lib/utils";

interface ReturnsChartProps {
  snapshots: PortfolioSnapshot[];
}

export function ReturnsChart({ snapshots }: ReturnsChartProps) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= 400);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const data = snapshots.map((s) => ({
    ...s,
    dateLabel: formatDate(s.date),
  }));

  const tickFontSize = isMobile ? 9 : 11;

  return (
    <div className="dca-card animate-fade-in-up stagger-6" style={{ padding: isMobile ? "16px 12px" : "20px 22px" }}>
      <h2
        className="card-header-accent"
        style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: "14px",
          fontWeight: 600,
          color: "var(--text-primary)",
          marginBottom: "20px",
        }}
      >
        Portfolio Performance
      </h2>
      <div style={{ height: isMobile ? "280px" : "350px", width: "100%" }}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={isMobile ? { left: -10, right: 5, top: 5, bottom: 0 } : undefined}>
            <defs>
              <linearGradient id="goldGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="rgba(200,150,46,0.18)" />
                <stop offset="40%" stopColor="rgba(200,150,46,0.08)" />
                <stop offset="70%" stopColor="rgba(200,150,46,0.03)" />
                <stop offset="100%" stopColor="rgba(200,150,46,0)" />
              </linearGradient>
              <linearGradient id="grayGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="rgba(158,154,144,0.08)" />
                <stop offset="100%" stopColor="rgba(158,154,144,0)" />
              </linearGradient>
            </defs>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="rgba(0,0,0,0.03)"
              vertical={false}
            />
            <XAxis
              dataKey="dateLabel"
              tick={{
                fontSize: tickFontSize,
                fill: "#9e9a90",
                fontFamily: "'JetBrains Mono', monospace",
              }}
              axisLine={{ stroke: "#e2e0da" }}
              tickLine={false}
            />
            <YAxis
              width={isMobile ? 45 : 60}
              tick={{
                fontSize: tickFontSize,
                fill: "#9e9a90",
                fontFamily: "'JetBrains Mono', monospace",
              }}
              tickFormatter={(v) => `$${(v / 1000).toFixed(1)}k`}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip
              formatter={(value, name) => [
                formatUsd(Number(value)),
                String(name) === "portfolioValueUsd"
                  ? "Portfolio Value"
                  : "Principal",
              ]}
              labelStyle={{
                color: "#1a1a1a",
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "12px",
                fontWeight: 600,
                marginBottom: "4px",
              }}
              contentStyle={{
                background: "#fff",
                border: "1px solid #e2e0da",
                borderRadius: "4px",
                boxShadow: "0 1px 2px rgba(0,0,0,0.04)",
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "12px",
              }}
              itemStyle={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "12px",
                padding: "2px 0",
              }}
            />
            <Legend
              formatter={(value) =>
                value === "portfolioValueUsd" ? "Portfolio Value" : "Principal"
              }
              wrapperStyle={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: isMobile ? "9px" : "11px",
                fontWeight: 600,
                color: "#9e9a90",
                textTransform: "uppercase" as const,
                letterSpacing: "0.5px",
              }}
            />
            <Area
              type="monotone"
              dataKey="principalUsd"
              stroke="#9e9a90"
              fill="url(#grayGradient)"
              strokeWidth={1.5}
              dot={false}
              activeDot={{ r: 5, fill: "#9e9a90", stroke: "#fff", strokeWidth: 2 }}
            />
            <Area
              type="monotone"
              dataKey="portfolioValueUsd"
              stroke="#c8962e"
              fill="url(#goldGradient)"
              strokeWidth={2.5}
              dot={false}
              activeDot={{ r: 5, fill: "#c8962e", stroke: "#fff", strokeWidth: 2 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
