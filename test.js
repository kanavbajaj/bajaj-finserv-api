const axios = require('axios');

const BASE_URL = 'http://localhost:8000';

// Test data from the examples
const testCases = [
    {
        name: "Example A",
        data: ["a", "1", "334", "4", "R", "$"],
        expectedSum: 339
    },
    {
        name: "Example B", 
        data: ["2", "a", "y", "4", "&", "-", "*", "5", "92", "b"],
        expectedSum: 103
    },
    {
        name: "Example C",
        data: ["A", "ABcD", "DOE"],
        expectedSum: 0
    }
];

async function testAPI() {
    console.log('🚀 Testing Bajaj Finserv API...\n');
    
    for (const testCase of testCases) {
        try {
            console.log(`📝 Testing: ${testCase.name}`);
            console.log(`Input: ${JSON.stringify(testCase.data)}`);
            
            const response = await axios.post(`${BASE_URL}/bfhl`, {
                data: testCase.data
            });
            
            console.log(`✅ Status: ${response.status}`);
            console.log(`Response: ${JSON.stringify(response.data, null, 2)}`);
            
            // Verify sum
            if (response.data.sum === String(testCase.expectedSum)) {
                console.log(`✅ Sum verification: PASSED (Expected: ${testCase.expectedSum}, Got: ${response.data.sum})`);
            } else {
                console.log(`❌ Sum verification: FAILED (Expected: ${testCase.expectedSum}, Got: ${response.data.sum})`);
            }
            
            // Verify required fields
            const requiredFields = ['is_success', 'user_id', 'email', 'roll_number', 'odd_numbers', 'even_numbers', 'alphabets', 'special_characters', 'sum', 'concat_string'];
            const missingFields = requiredFields.filter(field => !(field in response.data));
            
            if (missingFields.length === 0) {
                console.log(`✅ Required fields verification: PASSED`);
            } else {
                console.log(`❌ Required fields verification: FAILED - Missing: ${missingFields.join(', ')}`);
            }
            
            console.log('─'.repeat(50));
            
        } catch (error) {
            console.error(`❌ Error testing ${testCase.name}:`, error.message);
            console.log('─'.repeat(50));
        }
    }
}

// Test health endpoint
async function testHealthEndpoint() {
    try {
        console.log('🏥 Testing health endpoint...');
        const response = await axios.get(BASE_URL);
        console.log(`✅ Health endpoint: ${response.status} - ${response.data.message}`);
    } catch (error) {
        console.error('❌ Health endpoint error:', error.message);
    }
}

// Run tests
async function runTests() {
    try {
        await testHealthEndpoint();
        console.log('');
        await testAPI();
        console.log('\n✨ Testing completed!');
    } catch (error) {
        console.error('❌ Test runner error:', error.message);
    }
}

// Check if server is running
async function checkServer() {
    try {
        await axios.get(BASE_URL);
        return true;
    } catch (error) {
        return false;
    }
}

// Main execution
async function main() {
    const serverRunning = await checkServer();
    
    if (!serverRunning) {
        console.log('❌ Server is not running. Please start the server first:');
        console.log('   npm install');
        console.log('   npm start');
        return;
    }
    
    await runTests();
}

main();
