import { Asset, Platform } from './types';

export const MOCK_ASSETS: Asset[] = [
  {
    id: '1',
    symbol: 'ETH',
    name: 'Ethereum',
    price: 2456.78,
    change24h: 5.2,
    volume: 15600000000,
    marketCap: 295000000000,
    platform: 'Uniswap',
  },
  {
    id: '2',
    symbol: 'USDC',
    name: 'USD Coin',
    price: 1.00,
    change24h: 0.1,
    volume: 8900000000,
    marketCap: 32000000000,
    platform: 'Coinbase',
  },
  {
    id: '3',
    symbol: 'WBTC',
    name: 'Wrapped Bitcoin',
    price: 43250.00,
    change24h: -2.1,
    volume: 1200000000,
    marketCap: 6800000000,
    platform: 'Curve',
  },
  {
    id: '4',
    symbol: 'UNI',
    name: 'Uniswap',
    price: 8.45,
    change24h: 12.3,
    volume: 450000000,
    marketCap: 5100000000,
    platform: 'Uniswap',
  },
];

export const MOCK_PLATFORMS: Platform[] = [
  {
    id: '1',
    name: 'Uniswap',
    logo: '🦄',
    connected: true,
    assets: MOCK_ASSETS.filter(a => a.platform === 'Uniswap'),
  },
  {
    id: '2',
    name: 'Coinbase',
    logo: '🔵',
    connected: true,
    assets: MOCK_ASSETS.filter(a => a.platform === 'Coinbase'),
  },
  {
    id: '3',
    name: 'Curve',
    logo: '🌊',
    connected: false,
    assets: MOCK_ASSETS.filter(a => a.platform === 'Curve'),
  },
];

export const CHART_DATA = [
  { name: 'Jan', value: 15000 },
  { name: 'Feb', value: 18000 },
  { name: 'Mar', value: 16500 },
  { name: 'Apr', value: 22000 },
  { name: 'May', value: 19600 },
  { name: 'Jun', value: 25000 },
  { name: 'Jul', value: 28000 },
  { name: 'Aug', value: 32000 },
  { name: 'Sep', value: 29500 },
  { name: 'Oct', value: 35000 },
  { name: 'Nov', value: 38000 },
  { name: 'Dec', value: 42000 },
];
