// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { getSignals } from "@/services/trading-engine";

export async function fetchSignals() {
  return getSignals({ source: "auto" });
}
