import { useState } from "react";
import { getWallet, shortenAddress, TARGET_CHAIN_ID } from "./wallet";
import "./styles.css";

type WalletState = {
  address: string | null;
  chainId: number | null;
};

export default function App() {
  const [wallet, setWallet] = useState<WalletState>({
    address: null,
    chainId: null,
  });
  const [status, setStatus] = useState("Not connected");
  const [busy, setBusy] = useState(false);

  async function connectWallet() {
    // TODO 1: prevent duplicate requests and show a useful status.
    // TODO 2: request accounts, read the current chain, and update wallet state.
    // TODO 3: handle user rejection/provider errors without crashing the UI.
    const provider = getWallet();
    if (!provider) {
      setStatus("No injected wallet found. Install or enable a wallet.");
      return;
    }

    setBusy(true);
    try {
      const accounts = await provider.request({ method: "eth_requestAccounts" });
      const chainHex = await provider.request({ method: "eth_chainId" });
      setWallet({
        address: accounts?.[0] ?? null,
        chainId: Number.parseInt(chainHex, 16),
      });
      setStatus("Wallet connected");
    } catch {
      setStatus("Could not connect wallet");
    } finally {
      setBusy(false);
    }
  }

  async function switchToTargetChain() {
    // TODO 4: request a chain switch to TARGET_CHAIN_ID.
    // Convert the numeric chain ID to the hexadecimal format expected by wallets.
    setStatus("Switching network is not implemented yet");
  }

  const isWrongChain =
    wallet.chainId !== null && wallet.chainId !== TARGET_CHAIN_ID;

  return (
    <main className="shell">
      <section className="panel">
        <p className="eyebrow">WEB3 STARTER</p>
        <h1>Wallet check</h1>
        <p className="intro">
          Connect an injected wallet and make sure it is on the supported network.
        </p>

        {!wallet.address ? (
          <button onClick={connectWallet} disabled={busy}>
            {busy ? "Connecting…" : "Connect wallet"}
          </button>
        ) : (
          <div className="wallet">
            <span className="dot" />
            <div>
              <strong>{shortenAddress(wallet.address)}</strong>
              <small>Connected address</small>
            </div>
          </div>
        )}

        {wallet.address && (
          <div className={`network ${isWrongChain ? "warning" : "success"}`}>
            <div>
              <strong>
                {isWrongChain ? "Unsupported network" : "Network supported"}
              </strong>
              <small>
                Chain ID: {wallet.chainId ?? "Unknown"} · Expected: {TARGET_CHAIN_ID}
              </small>
            </div>
            {isWrongChain && (
              <button className="secondary" onClick={switchToTargetChain}>
                Switch network
              </button>
            )}
          </div>
        )}

        <p className="status" role="status">{status}</p>
      </section>
    </main>
  );
}
