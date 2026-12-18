// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { getMarket } from "@/services/trading-engine";

export async function fetchMarket(symbol = "EURUSD") {
  return getMarket(symbol, { source: "auto", count: 500 });
}
