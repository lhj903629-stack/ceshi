// 链灵·唤醒 - Wallet Operations (Self-Custodial)
// Uses ethers.js for local wallet operations - keys NEVER leave the device
// Architecture inspired by Token Core's keystore management

import { ethers } from 'ethers';

const SEPOLIA_RPC = 'https://rpc.sepolia.org';
export const SEPOLIA_CHAIN_ID = 11155111;

// Generate a new wallet locally (like Token Core's wallet creation)
export function createWallet(): { address: string; mnemonic: string; privateKey: string } {
  const wallet = ethers.Wallet.createRandom();
  return {
    address: wallet.address,
    mnemonic: wallet.mnemonic!.phrase,
    privateKey: wallet.privateKey,
  };
}

// Import wallet from mnemonic (like Token Core's import flow)
export function importWalletFromMnemonic(mnemonic: string): { address: string; privateKey: string } | null {
  try {
    if (!ethers.Mnemonic.isValidMnemonic(mnemonic)) {
      return null;
    }
    const wallet = ethers.Wallet.fromPhrase(mnemonic);
    return {
      address: wallet.address,
      privateKey: wallet.privateKey,
    };
  } catch {
    return null;
  }
}

// Import wallet from private key
export function importWalletFromPrivateKey(privateKey: string): { address: string } | null {
  try {
    const wallet = new ethers.Wallet(privateKey);
    return { address: wallet.address };
  } catch {
    return null;
  }
}

// Encrypt private key with password (local only - Token Core keystore pattern)
export async function encryptPrivateKey(
  privateKey: string,
  password: string
): Promise<string> {
  const wallet = new ethers.Wallet(privateKey);
  const encryptedJson = await wallet.encrypt(password);
  return encryptedJson;
}

// Decrypt private key with password
export async function decryptPrivateKey(
  encryptedJson: string,
  password: string
): Promise<string | null> {
  try {
    const wallet = await ethers.Wallet.fromEncryptedJson(encryptedJson, password);
    return wallet.privateKey;
  } catch {
    return null;
  }
}

// Get provider for Sepolia testnet
export function getSepoliaProvider(): ethers.JsonRpcProvider {
  return new ethers.JsonRpcProvider(SEPOLIA_RPC);
}

// Get balance for address
export async function getBalance(address: string): Promise<string> {
  try {
    const provider = getSepoliaProvider();
    const balance = await provider.getBalance(address);
    return ethers.formatEther(balance);
  } catch {
    return '0';
  }
}

// Sign transaction locally (self-custodial - Token Core sign pattern)
export async function signTransaction(
  privateKey: string,
  to: string,
  value: string,
  chainId: number = SEPOLIA_CHAIN_ID
): Promise<{ signedTx: string; hash: string } | null> {
  try {
    const provider = getSepoliaProvider();
    const wallet = new ethers.Wallet(privateKey, provider);

    const tx = await wallet.sendTransaction({
      to,
      value: ethers.parseEther(value),
      chainId,
    });

    return {
      signedTx: tx.hash,
      hash: tx.hash,
    };
  } catch (error: any) {
    console.error('Transaction signing failed:', error.message);
    return null;
  }
}

// Alias for signTransaction (used by main page)
export const signAndSendTransaction = signTransaction;

// Sign message locally (for DApp interactions)
export async function signMessage(
  privateKey: string,
  message: string
): Promise<string | null> {
  try {
    const wallet = new ethers.Wallet(privateKey);
    const signature = await wallet.signMessage(message);
    return signature;
  } catch {
    return null;
  }
}

// Validate Ethereum address
export function isValidAddress(address: string): boolean {
  return ethers.isAddress(address);
}

// Format address for display (truncated)
export function formatAddress(address: string): string {
  if (!address || address.length < 10) return address;
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
}

// Get Sepolia faucet info
export function getFaucetInfo(): { name: string; url: string }[] {
  return [
    { name: 'Alchemy Sepolia Faucet', url: 'https://sepoliafaucet.com' },
    { name: 'Infura Sepolia Faucet', url: 'https://www.infura.io/faucet/sepolia' },
    { name: 'Google Cloud Sepolia Faucet', url: 'https://cloud.google.com/application/web3/faucet/ethereum/sepolia' },
  ];
}
