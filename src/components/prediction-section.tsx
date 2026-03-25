"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import type { PredictionPoint } from "@/lib/types";
import { formatUsd } from "@/lib/utils";

interface PredictionSectionProps {
  predictions: PredictionPoint[];
  totalBtc: number;
}

export function PredictionSection({
  predictions,
}: PredictionSectionProps) {

  return (
    <div className="space-y-4">
      {/* Chart card */}
      <div className="dca-card animate-fade-in-up stagger-7" style={{ padding: "20px 22px" }}>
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
          24-Month Projection
        </h2>
        <div style={{ height: "350px", width: "100%" }}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={predictions}>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="rgba(0,0,0,0.03)"
                vertical={false}
              />
              <XAxis
                dataKey="date"
                tick={{
                  fontSize: 11,
                  fill: "#9e9a90",
                  fontFamily: "'JetBrains Mono', monospace",
                }}
                interval={3}
                axisLine={{ stroke: "#e2e0da" }}
                tickLine={false}
              />
              <YAxis
                tick={{
                  fontSize: 11,
                  fill: "#9e9a90",
                  fontFamily: "'JetBrains Mono', monospace",
                }}
                tickFormatter={(v) => `$${(v / 1000).toFixed(1)}k`}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                formatter={(value, name) => {
                  const labels: Record<string, string> = {
                    value250k: "BTC @ $250k",
                    value150k: "BTC @ $150k",
                    principal: "Cost Basis",
                  };
                  return [
                    formatUsd(Number(value)),
                    labels[String(name)] || String(name),
                  ];
                }}
                contentStyle={{
                  background: "#fff",
                  border: "1px solid #e2e0da",
                  borderRadius: "4px",
                  boxShadow: "0 1px 2px rgba(0,0,0,0.04)",
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "12px",
                }}
                labelStyle={{
                  color: "#1a1a1a",
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "12px",
                  fontWeight: 600,
                  marginBottom: "4px",
                }}
                itemStyle={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "12px",
                  padding: "2px 0",
                }}
              />
              <Legend
                formatter={(value) => {
                  const labels: Record<string, string> = {
                    value250k: "BTC @ $250k",
                    value150k: "BTC @ $150k",
                    principal: "Cost Basis",
                  };
                  return labels[value] || value;
                }}
                wrapperStyle={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "11px",
                  fontWeight: 600,
                  color: "#9e9a90",
                  textTransform: "uppercase" as const,
                  letterSpacing: "0.5px",
                }}
              />
              <Line
                type="monotone"
                dataKey="principal"
                stroke="#9e9a90"
                strokeWidth={1.5}
                strokeDasharray="6 4"
                dot={false}
                activeDot={{ r: 4, fill: "#9e9a90", stroke: "#fff", strokeWidth: 2 }}
              />
              <Line
                type="monotone"
                dataKey="value150k"
                stroke="#6bc78f"
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 4, fill: "#6bc78f", stroke: "#fff", strokeWidth: 2 }}
              />
              <Line
                type="monotone"
                dataKey="value250k"
                stroke="#1a8a4a"
                strokeWidth={2.5}
                dot={false}
                activeDot={{ r: 5, fill: "#1a8a4a", stroke: "#fff", strokeWidth: 2 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

    </div>
  );
}
