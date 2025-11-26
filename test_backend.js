import fetch from 'node-fetch';

async function testEmailFetch() {
    try {
        console.log('Fetching emails from backend...');
        const response = await fetch('http://localhost:3001/api/emails');
        const data = await response.json();

        console.log('Response:', JSON.stringify(data, null, 2));

        if (data.success && data.emails.length > 0) {
            console.log('\n=== Latest Email ===');
            console.log('Subject:', data.emails[0].subject);
            console.log('From:', data.emails[0].from);
            console.log('Body preview:', data.emails[0].body.substring(0, 200));
        }
    } catch (error) {
        console.error('Error:', error.message);
    }
}

testEmailFetch();
