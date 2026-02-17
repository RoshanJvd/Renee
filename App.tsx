
import React, { useState, useCallback } from 'react';
import { NAV_ITEMS } from './constants';
import { WalletState } from './types';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './views/Dashboard';
import StakingVesting from './views/StakingVesting';
import Referrals from './views/Referrals';
import NFTGate from './views/NFTGate';
import HistoryView from './views/HistoryView';
import { ToastContainer, toast } from './components/Toast';
import { Lock, ArrowUpRight, ArrowDownLeft, ShieldCheck, Award } from 'lucide-react';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  
  // Live State
  const [bnbBalance, setBnbBalance] = useState(12.45);
  const [ataBalance, setAtaBalance] = useState(24500.00);
  const [stakedAta, setStakedAta] = useState(25000.00);
  const [transactions, setTransactions] = useState([
    { id: '0x123...abc', type: 'Stake', asset: 'ATA', amount: '2,500.00', status: 'Confirmed', date: 'Just now', icon: <Lock className="text-yellow-500" /> },
    { id: '0xdef...456', type: 'Deposit', asset: 'BNB', amount: '10.00', status: 'Confirmed', date: '2 hours ago', icon: <ArrowDownLeft className="text-emerald-500" /> },
  ]);

  const [wallet, setWallet] = useState<WalletState>({
    isConnected: false,
    address: null,
    balance: '0.00 BNB',
    ataBalance: '0.00 ATA',
    chain: 'BNB Smart Chain (Testnet)'
  });
  const [isConnecting, setIsConnecting] = useState(false);

  const connectWallet = useCallback(async () => {
    setIsConnecting(true);
    await new Promise(resolve => setTimeout(resolve, 1200));
    setWallet(prev => ({ ...prev, isConnected: true, address: '0x71C765...d283cc1' }));
    setIsConnecting(false);
    toast('Wallet Connected Successfully!', 'success');
  }, []);

  const disconnectWallet = useCallback(() => {
    setWallet(prev => ({ ...prev, isConnected: false, address: null }));
    toast('Wallet Disconnected', 'info');
  }, []);

  const addTransaction = (type: string, amount: string, asset: string) => {
    const icons: any = {
      'Deposit': <ArrowDownLeft className="text-emerald-500" />,
      'Withdraw': <ArrowUpRight className="text-rose-500" />,
      'Stake': <Lock className="text-yellow-500" />,
      'Claim': <Award className="text-indigo-500" />,
      'Mint': <ShieldCheck className="text-blue-500" />
    };
    
    const newTx = {
      id: '0x' + Math.random().toString(16).slice(2, 8) + '...' + Math.random().toString(16).slice(2, 5),
      type,
      asset,
      amount,
      status: 'Confirmed',
      date: 'Just now',
      icon: icons[type] || <Lock className="text-zinc-500" />
    };
    setTransactions(prev => [newTx, ...prev]);
  };

  const updateBnb = (amount: number) => setBnbBalance(prev => prev + amount);
  const updateAta = (amount: number) => setAtaBalance(prev => prev + amount);
  const updateStaked = (amount: number) => setStakedAta(prev => prev + amount);

  const currentWalletState = {
    ...wallet,
    balance: `${bnbBalance.toFixed(2)} BNB`,
    ataBalance: `${ataBalance.toLocaleString()} ATA`,
    stakedAta: stakedAta.toLocaleString()
  };

  const renderContent = () => {
    const commonProps = { 
      wallet: currentWalletState, 
      updateBnb, 
      updateAta, 
      updateStaked,
      addTransaction,
      bnbBalanceNumeric: bnbBalance,
      ataBalanceNumeric: ataBalance,
      stakedAtaNumeric: stakedAta
    };

    switch (activeTab) {
      case 'dashboard': return <Dashboard {...commonProps} />;
      case 'staking': return <StakingVesting {...commonProps} />;
      case 'referrals': return <Referrals wallet={currentWalletState} />;
      case 'nfts': return <NFTGate wallet={currentWalletState} />;
      case 'history': return <HistoryView wallet={currentWalletState} transactions={transactions} />;
      default: return <Dashboard {...commonProps} />;
    }
  };

  return (
    <div className="flex h-screen bg-[#0a0a0b] text-zinc-100 overflow-hidden font-sans">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <div className="flex-1 flex flex-col min-w-0">
        <Header wallet={currentWalletState} connectWallet={connectWallet} disconnectWallet={disconnectWallet} isConnecting={isConnecting} />
        <main className="flex-1 overflow-y-auto p-4 md:p-8">
          <div className="max-w-7xl mx-auto">
            {!wallet.isConnected && activeTab !== 'dashboard' ? (
              <div className="flex flex-col items-center justify-center h-[60vh] text-center space-y-6">
                <div className="p-6 bg-zinc-900/50 rounded-full border border-zinc-800">
                  <Lock className="w-16 h-16 text-zinc-500" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold">Wallet Connection Required</h2>
                  <p className="text-zinc-400 mt-2">Connect your wallet to access staking, referrals, and exclusive NFTs.</p>
                </div>
                <button onClick={connectWallet} className="px-8 py-3 bg-yellow-500 hover:bg-yellow-400 text-black font-bold rounded-xl transition-all shadow-lg shadow-yellow-500/20">Connect Metamask</button>
              </div>
            ) : (
              renderContent()
            )}
          </div>
        </main>
      </div>
      <ToastContainer />
    </div>
  );
};

export default App;
