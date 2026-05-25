
require('dotenv').config();
const { scanNewContracts } = require('./scanner');
const { analyzeContract } = require('./agent');

async function main() {
    console.log('🤖 Starting AI Smart Contract Auditor...');
    console.log('📡 Connected to network. Listening for new contract deployments...');
    
    scanNewContracts(async (contractAddress, sourceCode) => {
        console.log(`\n🔍 Detected new contract at ${contractAddress}`);
        console.log('🧠 Analyzing with OpenCode + Gemini Pro models...');
        
        try {
            const analysis = await analyzeContract(sourceCode);
            if (analysis.vulnerabilities.length > 0) {
                console.log(`⚠️  VULNERABILITIES FOUND in ${contractAddress}:`);
                analysis.vulnerabilities.forEach(v => {
                    console.log(`  - [${v.severity.toUpperCase()}] ${v.type}: ${v.description}`);
                });
                console.log('🚨 Automated report generated and queued for submission.');
            } else {
                console.log(`✅ No critical vulnerabilities found in ${contractAddress}.`);
            }
        } catch (error) {
            console.error(`❌ Error analyzing contract ${contractAddress}:`, error.message);
        }
    });
}

main().catch(console.error);
