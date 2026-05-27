/**
 * ModelHub Migration Example — Node.js
 * Switch from OpenAI to DeepSeek V4 Flash via ModelHub
 */
import OpenAI from 'openai';

// Just change these two lines:
const client = new OpenAI({
    apiKey: 'YOUR_MODELHUB_API_KEY',  // Get at https://modelhub-api.com
    baseURL: 'https://modelhub-api.com/v1'
});

// Everything below stays exactly the same
async function main() {
    const response = await client.chat.completions.create({
        model: 'deepseek-v4-flash',
        messages: [
            { role: 'system', content: 'You are a helpful assistant.' },
            { role: 'user', content: 'Explain why DeepSeek V4 Flash is cost-effective.' }
        ],
        temperature: 0.7,
        max_tokens: 500
    });

    console.log('Response:');
    console.log(response.choices[0].message.content);
    console.log(`\nTokens used: ${response.usage.total_tokens}`);
}

main().catch(console.error);
