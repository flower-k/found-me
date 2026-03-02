import { getDefaultConfig } from '@rainbow-me/rainbowkit';
import { http } from 'wagmi';
import {
  mainnet,
  sepolia,
} from 'wagmi/chains';

export const config = getDefaultConfig({
  appName: 'RainbowKit App',
  projectId: 'baecf5a2ed28c5de8ea7d13d5e9ec127',
  chains: [
    mainnet,
    sepolia,
  ],
  transports: {
    [mainnet.id]: http('https://mainnet.infura.io/v3/2db2cb04076e4d868c1548bb8eeac9ee'),
    [sepolia.id]: http('https://sepolia.infura.io/v3/2db2cb04076e4d868c1548bb8eeac9ee'),
  },
  ssr: true,
});
