import { NextResponse } from "next/server";
import { fetchCurrentPrice } from "@/lib/coingecko";

export const revalidate = 86400;

export async function GET() {
  try {
    const price = await fetchCurrentPrice();
    return NextResponse.json({ price });
  } catch (error) {
    console.error("Error fetching current price:", error);
    return NextResponse.json(
      { error: "Failed to fetch current price" },
      { status: 500 }
    );
  }
}
