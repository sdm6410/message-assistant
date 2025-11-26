import imaps from 'imap-simple';
import dotenv from 'dotenv';

dotenv.config();

const config = {
    imap: {
        user: process.env.NAVER_ID,
        password: process.env.NAVER_PASSWORD,
        host: 'imap.naver.com',
        port: 993,
        tls: true,
        authTimeout: 10000,
        debug: console.log // Print debug info
    }
};

console.log('Trying to connect to Naver IMAP...');
console.log(`User: ${config.imap.user}`);
console.log(`Password length: ${config.imap.password ? config.imap.password.length : 0}`);

imaps.connect(config).then(function (connection) {
    console.log('✅ CONNECTION SUCCESSFUL!');
    return connection.openBox('INBOX').then(function () {
        console.log('✅ INBOX OPENED!');
        connection.end();
    });
}).catch(function (err) {
    console.log('❌ CONNECTION FAILED:');
    console.error(err);
});
