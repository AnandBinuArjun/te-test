# Discord Webhook Integration Setup

## How to Set Up Discord Webhook for Contact Form

1. **Create a Discord Webhook:**
   - Go to your Discord server
   - Select a channel where you want to receive contact form submissions
   - Click on the gear icon (Edit Channel)
   - Go to "Integrations" tab
   - Click "Create Webhook"
   - Copy the Webhook URL

2. **Configure the Webhook URL:**
   - Open the `config.js` file
   - Replace `'YOUR_DISCORD_WEBHOOK_URL_HERE'` with your actual Discord webhook URL
   - Save the file

3. **Test the Integration:**
   - Open `index.html` in your browser
   - Fill out the contact form
   - Submit the form
   - Check your Discord channel for the message

## Example Configuration

```javascript
const CONFIG = {
    DISCORD_WEBHOOK_URL: 'https://discord.com/api/webhooks/1234567890/abcde...'
};
```

## Troubleshooting

If you're not receiving messages in Discord:

1. Make sure the webhook URL is correct
2. Check browser console for any JavaScript errors (F12)
3. Ensure the webhook URL is properly formatted
4. Verify that your Discord server allows webhooks

## Security Note

Never commit your actual webhook URL to version control. Keep it in the `config.js` file and add it to your `.gitignore` if using Git.