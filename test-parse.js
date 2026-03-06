/**
 * Test script to parse a local .eml file with postal-mime.
 *
 * Usage: node test-parse.js [path-to-eml]
 *
 * Defaults to the sample .eml file in the project root.
 */
import { readFile } from 'node:fs/promises';
import PostalMime from 'postal-mime';

const emlPath = process.argv[2] || './Alert_ BTCUSDT Crossing 69,000.00.eml';

try {
    const raw = await readFile(emlPath);
    const parser = new PostalMime();
    const parsed = await parser.parse(raw);

    const subject = parsed.subject || '(No Subject)';
    const senderName = parsed.from?.name || 'Unknown';
    const senderEmail = parsed.from?.address || 'Unknown';
    const date = parsed.date || 'Unknown';

    console.log(`\n**${subject}**\n`);
    console.log(`**From:** ${senderName}`);
    console.log(`**Email:** ${senderEmail}`);
    console.log(`**Date:** ${date}\n`);
} catch (err) {
    console.error('Error parsing .eml file:', err.message);
    process.exit(1);
}
