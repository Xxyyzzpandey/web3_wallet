import { useConnection, useWallet } from "@solana/wallet-adapter-react";
import { useState } from "react";
import { LAMPORTS_PER_SOL } from "@solana/web3.js";

export function Airdrop() {
  const wallet = useWallet();
  const { connection } = useConnection();
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);

  async function sendAirdropToUser() {
    if (!wallet.publicKey) {
      alert("Please connect your wallet first!");
      return;
    }

    try {
      setLoading(true);
      const lamports = amount * LAMPORTS_PER_SOL;

      // Step 1: Request airdrop
      const signature = await connection.requestAirdrop(
        wallet.publicKey,
        lamports
      );

      // Step 2: Wait for confirmation (important)
      const latestBlockhash = await connection.getLatestBlockhash();

      await connection.confirmTransaction(
        { signature, ...latestBlockhash },
        "confirmed"
      );

      alert(`✅ Airdropped ${amount} SOL successfully!`);
    } catch (err) {
      console.error(err);
      alert("❌ Airdrop failed: " + err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <div>
        <input
          type="number"
          placeholder="Amount"
          onChange={(e) => setAmount(e.target.value)}
        />
        <button onClick={sendAirdropToUser} disabled={loading}>
          {loading ? "Airdropping..." : "Send Airdrop"}
        </button>
      </div>
    </>
  );
}
