async function test() {
    const groups = await fetch('http://localhost:5000/api/carrom/groups').then(r => r.json());
    console.log('=== CARROM GROUPS ===');
    console.log('Type:', typeof groups);
    console.log('Is Array:', Array.isArray(groups));
    console.log('Constructor:', groups?.constructor?.name);
    console.log('Length:', groups?.length);

    const matches = await fetch('http://localhost:5000/api/carrom/matches').then(r => r.json());
    console.log('\n=== CARROM MATCHES ===');
    console.log('Type:', typeof matches);
    console.log('Is Array:', Array.isArray(matches));
    console.log('Constructor:', matches?.constructor?.name);
    console.log('Length:', matches?.length);

    const standings = await fetch('http://localhost:5000/api/carrom/standings').then(r => r.json());
    console.log('\n=== CARROM STANDINGS ===');
    console.log('Type:', typeof standings);
    console.log('Is Object:', typeof standings === 'object');
    console.log('Has standings property:', !!standings?.standings);
    console.log('standings.standings type:', typeof standings?.standings);
    console.log('standings.standings is Array:', Array.isArray(standings?.standings));
}
test();
