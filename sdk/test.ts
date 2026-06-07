import { Enclave } from './src/index';
import * as dotenv from 'dotenv';
dotenv.config({ path: '../.env' });

const AGENT_LOGIC = `
function analyzeMarket(data: any) {
  return data.prices[data.prices.length - 1] > data.prices[0] ? 'up' : 'down';
}

function calculateRisk(marketData: any) {
  const volatility = Math.max(...marketData.prices) - Math.min(...marketData.prices);
  return volatility > marketData.prices[0] * 0.05 ? 'HIGH' : 'LOW';
}

function executeTrade(risk: string, amount: number) {
  return risk === 'LOW' ? { action: 'BUY', amount } : { action: 'HOLD', amount: 0 };
}
`;

async function main() {
  const client = new Enclave({
    privateKey: process.env.PRIVATE_KEY!,
    network: 'mainnet',
  });

  console.log('Testing enclave.protect()...\n');
  const result = await client.protect(AGENT_LOGIC, { shards: 3 });
  console.log('\nProtect result:');
  console.log(JSON.stringify(result, null, 2));

  console.log('\nTesting enclave.verify()...\n');
  const proof = await client.verify(result.agentId);
  console.log('\nVerify result:');
  console.log(JSON.stringify(proof, null, 2));
}

main().catch(console.error);