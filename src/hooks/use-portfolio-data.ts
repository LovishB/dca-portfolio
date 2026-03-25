"use client";

import { useState, useEffect } from "react";
import type {
  Transaction,
  PortfolioSnapshot,
  PredictionPoint,
  SummaryStats,
} from "@/lib/types";
import {
  buildPortfolioSnapshots,
  buildPredictions,
  calculateSummaryStats,
} from "@/lib/calculations";

interface PortfolioData {
  transactions: Transaction[];
  summary: SummaryStats;
  snapshots: PortfolioSnapshot[];
  predictions: PredictionPoint[];
  currentPrice: number;
  isLoading: boolean;
  error: string | null;
}

export function usePortfolioData(): PortfolioData {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [currentPrice, setCurrentPrice] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      try {
        const [txRes, priceRes] = await Promise.all([
          fetch("/api/transactions"),
          fetch("/api/current-price"),
        ]);

        if (!txRes.ok || !priceRes.ok) {
          throw new Error("Failed to fetch data");
        }

        const txData: Transaction[] = await txRes.json();
        const priceData = await priceRes.json();

        setTransactions(txData);
        setCurrentPrice(priceData.price);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unknown error");
      } finally {
        setIsLoading(false);
      }
    }

    load();
  }, []);

  const summary = calculateSummaryStats(transactions, currentPrice);
  const snapshots = buildPortfolioSnapshots(transactions, currentPrice);
  const predictions = buildPredictions(
    summary.totalBtc,
    summary.totalInvested,
    currentPrice
  );

  return {
    transactions,
    summary,
    snapshots,
    predictions,
    currentPrice,
    isLoading,
    error,
  };
}
