# Take-home challenge: Wallet connection & network guard

**Level:** Mid-level Web3 Front-End Developer  
**Timebox:** 15 minutes  
**Stack assumption:** React + TypeScript (Vite-style starter project)  
**Files:** `App.tsx`, `wallet.ts`, `mockProvider.ts`, `styles.css`

## Context

You are given a small wallet connection screen. It can request an account and read the active chain, but important pieces are incomplete. Finish the experience using the injected EIP-1193 provider. Do not add a wallet SDK.

## Requirements

1. **Connect wallet**
   - Disable the connect button while a request is in progress.
   - Request accounts with `eth_requestAccounts`, then read `eth_chainId`.
   - Show a shortened address (`first 6 characters…last 4 characters`).
   - Handle missing providers, empty account arrays, and rejected requests gracefully. Keep the UI usable after an error.

2. **Network guard**
   - The supported network is Sepolia (`chainId` **11155111**).
   - If the connected wallet is on another chain, show the existing warning state and allow the user to switch.
   - Call `wallet_switchEthereumChain` with the chain ID encoded as a hex string (for example, `0xaa36a7`).
   - After a successful switch, refresh the chain ID shown in the UI. Handle switch errors without leaving the UI stuck.

3. **Code quality**
   - Keep the implementation small and typed.
   - Avoid adding dependencies.
   - Do not log sensitive wallet data.
   - Preserve the existing visual structure; minor UX improvements are welcome.

## Acceptance checks

- Connecting on Sepolia shows a connected address and “Network supported”.
- Connecting on another chain shows “Unsupported network” and a working “Switch network” action.
- The switch action sends the correct EIP-1193 method and hex chain ID.
- A rejected connection or switch request displays a useful status and does not leave buttons disabled.
- The address is abbreviated rather than rendered in full.

## Suggested time allocation

- 2 min: inspect the files and identify the TODOs.
- 9 min: implement connection, address formatting, and network switching.
- 4 min: sanity-check success and error paths.

## Evaluation rubric (10 points)

- Wallet connection and loading state: **2**
- Correct chain detection and comparison: **2**
- Correct chain-switch request and state refresh: **3**
- Error/edge-case handling: **2**
- Readability and scope control: **1**

**Candidate deliverable:** Update the supplied files. A short note describing assumptions or anything unfinished is sufficient; no production deployment is expected.
