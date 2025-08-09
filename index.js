const fs = require('fs');

function decodeYValue(value, base) {
    return parseInt(value, parseInt(base));
}

function lagrangeInterpolation(points, k) {
    let secret = 0n; 

    for (let i = 0; i < k; i++) {
        let term = BigInt(points[i].y);
        for (let j = 0; j < k; j++) {
            if (i !== j) {
                term = (term * BigInt(0 - points[j].x)) / BigInt(points[i].x - points[j].x);
            }
        }
        secret += term;
    }
    return secret;
}

function solveSecretSharing(testCasePath) {
    const testCase = JSON.parse(fs.readFileSync(testCasePath, 'utf8'));

    const n = testCase.keys.n;
    const k = testCase.keys.k;

    const roots = [];
    for (const key in testCase) {
        if (key !== 'keys') {
            const x = parseInt(key);
            const base = testCase[key].base;
            const value = testCase[key].value;
            const y = decodeYValue(value, base);
            roots.push({ x: x, y: y });
        }
    }

    roots.sort((a, b) => a.x - b.x);

    const selectedRoots = roots.slice(0, k);

    const secret = lagrangeInterpolation(selectedRoots, k);
    console.log(`The secret (C) is: ${secret}`);
}

console.log("\n--- Test Case 1 ---");
solveSecretSharing("./Testcases/test_case_01.json");

console.log("\n--- Test Case 2 ---");
solveSecretSharing("./Testcases/test_case_02.json");


