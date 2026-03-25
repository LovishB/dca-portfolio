import { format } from "date-fns";
import { COINGECKO_API_BASE } from "./constants";

export async function fetchCurrentPrice(): Promise<number> {
  const res = await fetch(
    `${COINGECKO_API_BASE}/simple/price?ids=bitcoin&vs_currencies=usd`
  );
  if (!res.ok) {
    // Fallback: try CoinCap API if CoinGecko is rate-limited
    const fallback = await fetch("https://api.coincap.io/v2/assets/bitcoin");
    if (!fallback.ok) throw new Error(`Price API error: ${res.status}`);
    const fallbackData = await fallback.json();
    return parseFloat(fallbackData.data.priceUsd);
  }
  const data = await res.json();
  return data.bitcoin.usd;
}

export async function fetchHistoricalPrice(date: Date): Promise<number> {
  const dateStr = format(date, "dd-MM-yyyy");
  const res = await fetch(
    `${COINGECKO_API_BASE}/coins/bitcoin/history?date=${dateStr}&localization=false`
  );
  if (!res.ok) throw new Error(`CoinGecko history API error: ${res.status}`);
  const data = await res.json();
  return data.market_data.current_price.usd;
}
