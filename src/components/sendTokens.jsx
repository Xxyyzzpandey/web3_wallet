import { useConnection, useWallet } from "@solana/wallet-adapter-react"
import { LAMPORTS_PER_SOL, PublicKey, SystemProgram, Transaction } from "@solana/web3.js";

 

 export function SendTokend(){
    const wallet=useWallet();
    const {connection}=useConnection();
    async function sendTokens(){
        let to=document.getElementById("id").value ;
        let amount=document.getElementById("amount").value;

        const transaction=new Transaction();
        transaction.add(SystemProgram.transfer({
            fromPubkey:wallet.publicKey,
            toPubkey:new PublicKey(to),
            lamports:amount* LAMPORTS_PER_SOL,
        }))
        await wallet.sendTransaction(transaction,connection);
        alert("sent "+amount+ "SOL to "+to);

        return<>
           <input id="id" type="text" placeholder="To"/>
           <input id="amount" type="text" placeholder="Amount"/>
           <button onClick={sendTokens }>Send</button>
        </>
    }
 }