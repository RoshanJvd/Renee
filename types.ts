
export interface WalletState {
  isConnected: boolean;
  address: string | null;
  balance: string;
  ataBalance: string;
  chain: string;
}

export interface StakingPool {
  id: string;
  name: string;
  apr: number;
  totalStaked: string;
  userStaked: string;
  lockPeriod: string;
  rewardToken: string;
}

export interface VestingSchedule {
  id: string;
  totalAmount: string;
  claimedAmount: string;
  nextUnlockDate: string;
  status: 'Active' | 'Completed' | 'Pending';
}

export interface ReferralTier {
  level: number;
  name: string;
  requiredVolume: string;
  multiplier: number;
  activeUsers: number;
}

export interface NFT {
  id: number;
  name: string;
  tier: string;
  image: string;
  minted: boolean;
}
