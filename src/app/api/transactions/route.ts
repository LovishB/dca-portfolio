import { NextResponse } from "next/server";
import { WALLET_ADDRESS, DCA_AMOUNT_USD } from "@/lib/constants";
import { fetchTransactions, parseIncomingTransactions } from "@/lib/mempool";
import type { Transaction } from "@/lib/types";

export const revalidate = 86400;

export async function GET() {
  try {
    const rawTxs = await fetchTransactions(WALLET_ADDRESS);
    const parsed = parseIncomingTransactions(rawTxs, WALLET_ADDRESS);

    const transactions: Transaction[] = parsed.map((tx) => {
      const date = new Date(tx.blockTime * 1000);
      const priceAtDate = DCA_AMOUNT_USD / tx.amountBtc;

      return {
        txid: tx.txid,
        date: date.toISOString().split("T")[0],
        blockTime: tx.blockTime,
        amountSats: tx.amountSats,
        amountBtc: tx.amountBtc,
        priceAtDate,
        usdValue: DCA_AMOUNT_USD,
      };
    });

    return NextResponse.json(transactions);
  } catch (error) {
    console.error("Error fetching transactions:", error);
    return NextResponse.json(
      { error: "Failed to fetch transactions" },
      { status: 500 }
    );
  }
}
