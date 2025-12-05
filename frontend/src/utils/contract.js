import { Contract } from 'ethers';
import contractData from '../contracts/DocReviewChain.json';

const CONTRACT_ADDRESS = contractData.address || 'YOUR_CONTRACT_ADDRESS_HERE';
const CONTRACT_ABI = contractData.abi;

export const getContract = (signer) => {
  return new Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer);
};

export const getContractReadOnly = (provider) => {
  return new Contract(CONTRACT_ADDRESS, CONTRACT_ABI, provider);
};

export { CONTRACT_ADDRESS, CONTRACT_ABI };
