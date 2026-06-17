const endpoints = [
    'http://localhost:5000/api/healthz',
    'http://localhost:5000/api/dashboard/stats',
    'http://localhost:5000/api/carrom/groups',
    'http://localhost:5000/api/carrom/matches',
    'http://localhost:5000/api/carrom/standings',
    'http://localhost:5000/api/carrom/bracket',
    'http://localhost:5000/api/chess/groups',
    'http://localhost:5000/api/chess/fixtures',
    'http://localhost:5000/api/chess/standings',
    'http://localhost:5000/api/chess/finals',
    'http://localhost:5000/api/jenga/groups',
    'http://localhost:5000/api/jenga/matches',
    'http://localhost:5000/api/jenga/standings',
    'http://localhost:5000/api/olympics/teams',
    'http://localhost:5000/api/olympics/games',
    'http://localhost:5000/api/olympics/standings',
    'http://localhost:5000/api/rulebook'
];

async function testEndpoints() {
    console.log('Testing API Endpoints...\n');
    for (const endpoint of endpoints) {
        try {
            const response = await fetch(endpoint, { timeout: 5000 });
            const data = await response.json();
            console.log(`✓ ${endpoint}`);
            console.log(`  Status: ${response.status}, Data keys: ${Object.keys(data).join(', ')}\n`);
        } catch (error) {
            console.log(`✗ ${endpoint}`);
            console.log(`  Error: ${error.message}\n`);
        }
    }
}

testEndpoints();
