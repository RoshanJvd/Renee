
import React from 'react';
import { 
  LayoutDashboard, 
  Coins, 
  Users, 
  ShieldCheck, 
  History, 
  ExternalLink,
  Wallet,
  ArrowUpRight,
  ArrowDownLeft,
  Lock
} from 'lucide-react';
import { StakingPool, ReferralTier, NFT, VestingSchedule } from './types';

export const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
  { id: 'staking', label: 'Staking & Vesting', icon: <Lock size={20} /> },
  { id: 'referrals', label: 'Referral System', icon: <Users size={20} /> },
  { id: 'nfts', label: 'NFT Gate', icon: <ShieldCheck size={20} /> },
  { id: 'history', label: 'History', icon: <History size={20} /> },
];

export const STAKING_POOLS: StakingPool[] = [
  { id: '1', name: 'Flexible ATA', apr: 12.5, totalStaked: '1,250,000', userStaked: '0', lockPeriod: 'No Lock', rewardToken: 'ATA' },
  { id: '2', name: 'ATA Locked (30d)', apr: 24.0, totalStaked: '4,500,000', userStaked: '2,500', lockPeriod: '30 Days', rewardToken: 'ATA' },
  { id: '3', name: 'Reene Premium (90d)', apr: 45.0, totalStaked: '12,000,000', userStaked: '10,000', lockPeriod: '90 Days', rewardToken: 'ATA' },
];

export const VESTING_SCHEDULES: VestingSchedule[] = [
  { id: 'VS-001', totalAmount: '50,000', claimedAmount: '12,500', nextUnlockDate: '2024-06-15', status: 'Active' },
  { id: 'VS-002', totalAmount: '10,000', claimedAmount: '10,000', nextUnlockDate: '-', status: 'Completed' },
];

export const REFERRAL_TIERS: ReferralTier[] = [
  { level: 1, name: 'Rookie', requiredVolume: '0', multiplier: 1.0, activeUsers: 5 },
  { level: 2, name: 'Elite', requiredVolume: '5,000', multiplier: 1.2, activeUsers: 12 },
  { level: 3, name: 'Whale', requiredVolume: '25,000', multiplier: 1.5, activeUsers: 28 },
  { level: 4, name: 'Legend', requiredVolume: '100,000', multiplier: 2.0, activeUsers: 64 },
  { level: 5, name: 'Oracle', requiredVolume: '500,000', multiplier: 3.5, activeUsers: 152 },
];

export const NFTS: NFT[] = [
  { id: 1, name: "Reene Genesis #01", tier: "Bronze", image: "https://picsum.photos/seed/n1/400/400", minted: true },
  { id: 2, name: "Reene Elite #05", tier: "Silver", image: "https://picsum.photos/seed/n2/400/400", minted: false },
  { id: 3, name: "Reene Oracle #02", tier: "Mythic", image: "https://picsum.photos/seed/n3/400/400", minted: false },
];
