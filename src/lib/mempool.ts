import { MEMPOOL_API_BASE, SATS_PER_BTC } from "./constants";

interface MempoolVout {
  scriptpubkey_address?: string;
  value: number;
}

interface MempoolTx {
  txid: string;
  vout: MempoolVout[];
  status: {
    confirmed: boolean;
    block_time?: number;
  };
}

interface ParsedTx {
  txid: string;
  blockTime: number;
  amountSats: number;
  amountBtc: number;
}

export async function fetchTransactions(address: string): Promise<MempoolTx[]> {
  const allTxs: MempoolTx[] = [];
  let lastTxid: string | undefined;

  while (true) {
    const url = lastTxid
      ? `${MEMPOOL_API_BASE}/address/${address}/txs/chain/${lastTxid}`
      : `${MEMPOOL_API_BASE}/address/${address}/txs/chain`;

    const res = await fetch(url);
    if (!res.ok) throw new Error(`Mempool API error: ${res.status}`);

    const txs: MempoolTx[] = await res.json();
    allTxs.push(...txs);

    if (txs.length < 25) break;
    lastTxid = txs[txs.length - 1].txid;
  }

  return allTxs;
}

export function parseIncomingTransactions(
  txs: MempoolTx[],
  address: string
): ParsedTx[] {
  const incoming: ParsedTx[] = [];

  for (const tx of txs) {
    if (!tx.status.confirmed || !tx.status.block_time) continue;

    const receivedSats = tx.vout
      .filter((out) => out.scriptpubkey_address === address)
      .reduce((sum, out) => sum + out.value, 0);

    if (receivedSats > 0) {
      incoming.push({
        txid: tx.txid,
        blockTime: tx.status.block_time,
        amountSats: receivedSats,
        amountBtc: receivedSats / SATS_PER_BTC,
      });
    }
  }

  return incoming.sort((a, b) => a.blockTime - b.blockTime);
}
