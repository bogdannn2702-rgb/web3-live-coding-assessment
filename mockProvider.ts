// Optional helper for manual testing without a browser wallet.
// In the browser console, run: window.ethereum = createMockProvider()
import type { Eip1193Provider } from "./wallet";

export function createMockProvider(): Eip1193Provider {
  let chainId = "0x1";

  return {
    async request({ method, params }) {
      if (method === "eth_requestAccounts") {
        return ["0x1234567890abcdef1234567890abcdef12345678"];
      }
      if (method === "eth_chainId") return chainId;
      if (method === "wallet_switchEthereumChain") {
        const requested = (params?.[0] as { chainId?: string } | undefined)?.chainId;
        if (!requested) throw new Error("Missing chainId");
        chainId = requested;
        return null;
      }
      throw new Error(`Unsupported mock method: ${method}`);
    },
  };
}
