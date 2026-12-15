// Minimal EIP-1193 provider typing; no wallet library is required.
export type Eip1193Provider = {
  request: (args: { method: string; params?: unknown[] }) => Promise<any>;
};

declare global {
  interface Window {
    ethereum?: Eip1193Provider;
  }
}

export const TARGET_CHAIN_ID = 11155111; // Ethereum Sepolia

export function getWallet(): Eip1193Provider | undefined {
  return typeof window === "undefined" ? undefined : window.ethereum;
}

export function shortenAddress(address: string): string {
  // TODO 5: return a compact address such as 0x1234…abcd.
  return address;
}
