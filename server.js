import express from 'express';
import cors from 'cors';
import imaps from 'imap-simple';
import { simpleParser } from 'mailparser';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

app.get('/api/emails', async (req, res) => {
    const limit = parseInt(req.query.limit) || 10; // Default to 10 if not specified

    const config = {
        imap: {
            user: process.env.NAVER_ID,
            password: process.env.NAVER_PASSWORD,
            host: 'imap.naver.com',
            port: 993,
            tls: true,
            authTimeout: 3000
        }
    };

    try {
        const connection = await imaps.connect(config);
        await connection.openBox('INBOX');

        const searchCriteria = ['ALL'];
        const fetchOptions = {
            bodies: [''],
            markSeen: false
        };

        // Fetch emails based on limit
        const messages = await connection.search(searchCriteria, fetchOptions);
        const recentMessages = messages.slice(-limit).reverse(); // Get last N and reverse to show newest first

        const emails = await Promise.all(recentMessages.map(async (message) => {
            const all = message.parts.find(part => part.which === '');
            const id = message.attributes.uid;

            // Parse the email using mailparser
            const parsed = await simpleParser(all.body);

            // Extract text content (prefer text over html)
            let body = parsed.text || '';

            // If no text, try to extract from HTML
            if (!body && parsed.html) {
                // Simple HTML to text conversion (remove tags)
                body = parsed.html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
            }

            return {
                id: id,
                subject: parsed.subject || '(제목 없음)',
                from: parsed.from?.text || '(발신자 없음)',
                date: parsed.date || new Date(),
                body: body || '(내용 없음)'
            };
        }));

        connection.end();
        res.json({ success: true, emails });

    } catch (error) {
        console.error('IMAP Error:', error);
        res.status(500).json({
            success: false,
            error: error.message,
            hint: "네이버 IMAP 설정이 켜져있는지, 아이디/비밀번호가 올바른지 확인해주세요."
        });
    }
});

app.listen(PORT, () => {
    console.log(`Backend server running on http://localhost:${PORT}`);
});
