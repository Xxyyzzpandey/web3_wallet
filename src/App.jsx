
import React, { FC, useMemo } from 'react';
import { ConnectionProvider, WalletProvider } from '@solana/wallet-adapter-react';
import { WalletAdapterNetwork } from '@solana/wallet-adapter-base';
import { UnsafeBurnerWalletAdapter } from '@solana/wallet-adapter-wallets';
import {
    WalletModalProvider,
    WalletDisconnectButton,
    WalletMultiButton
} from '@solana/wallet-adapter-react-ui';
import { clusterApiUrl } from '@solana/web3.js';

// Default styles that can be overridden by your app
import '@solana/wallet-adapter-react-ui/styles.css';

import { Airdrop } from './components/airdrop';
import { ShowBalance } from './components/showBalance';
import { SignMessage } from './components/signMessage';

function App() {
  
  return (
   <>
    <ConnectionProvider endpoint={"https://solana-devnet.g.alchemy.com/v2/qXacKLXPyxho8Oi0ng879"}>
            <WalletProvider wallets={[]} >
                <WalletModalProvider>
                  <WalletMultiButton/>
                  <WalletDisconnectButton/>
                    <div>hi there </div>
                    {/* <Airdrop/> */}
                    {/* <ShowBalance/> */}
                    <SignMessage/>
                </WalletModalProvider>
            </WalletProvider>
        </ConnectionProvider>
   </>
  )
}

export default App
