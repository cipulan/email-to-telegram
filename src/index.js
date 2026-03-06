import PostalMime from 'postal-mime';

export default {
    async email(message, env, ctx) {
        try {
            // Read raw email into ArrayBuffer
            const rawEmail = await new Response(message.raw).arrayBuffer();

            // Parse with postal-mime
            const parser = new PostalMime();
            const parsed = await parser.parse(rawEmail);

            // Extract sender info
            const from = parsed.from;
            const senderName = from?.name || 'Unknown';
            const senderEmail = from?.address || message.from;
            const subject = parsed.subject || '(No Subject)';
            const date = parsed.date || 'Unknown';

            // Format message for Telegram
            const text = [
                `*${escapeMarkdown(subject)}*`,
                '',
                `*From:* ${escapeMarkdown(senderName)}`,
                `*Email:* ${escapeMarkdown(senderEmail)}`,
                `*Date:* ${escapeMarkdown(date)}`,
            ].join('\n');

            // Send to Telegram
            const telegramUrl = `https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`;

            const response = await fetch(telegramUrl, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    chat_id: env.TELEGRAM_CHAT_ID,
                    text: text,
                    parse_mode: 'MarkdownV2',
                }),
            });

            if (!response.ok) {
                const error = await response.text();
                console.error('Telegram API error:', error);
            }
        } catch (err) {
            console.error('Failed to process email:', err);
        }
    },
};

/**
 * Escape special characters for Telegram MarkdownV2
 */
function escapeMarkdown(text) {
    return text.replace(/[_*[\]()~`>#+\-=|{}.!\\]/g, '\\$&');
}
