const http = require('http');

const testData = {
    data: ["2", "a", "y", "4", "&", "-", "*", "5", "92", "b"]
};

const postData = JSON.stringify(testData);

const options = {
    hostname: 'localhost',
    port: 8000,
    path: '/bfhl',
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(postData)
    }
};

const req = http.request(options, (res) => {
    console.log(`Status: ${res.statusCode}`);
    
    let data = '';
    res.on('data', (chunk) => {
        data += chunk;
    });
    
    res.on('end', () => {
        const response = JSON.parse(data);
        console.log('Response:');
        console.log(JSON.stringify(response, null, 2));
        
        // Verify expected results
        console.log('\nVerification:');
        console.log(`Expected sum: 103, Got: ${response.sum}`);
        console.log(`Expected even numbers: ["2","4","92"], Got: ${JSON.stringify(response.even_numbers)}`);
        console.log(`Expected odd numbers: ["5"], Got: ${JSON.stringify(response.odd_numbers)}`);
        console.log(`Expected alphabets: ["A","Y","B"], Got: ${JSON.stringify(response.alphabets)}`);
        console.log(`Expected special characters: ["&","-","*"], Got: ${JSON.stringify(response.special_characters)}`);
    });
});

req.on('error', (e) => {
    console.error(`Problem with request: ${e.message}`);
});

req.write(postData);
req.end();
