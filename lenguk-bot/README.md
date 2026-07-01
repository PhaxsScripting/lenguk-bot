# LengUK bot — quick reference

Full step-by-step walkthrough is in the chat where this was generated.
This file is just a quick reminder once you've done it once.

## One-time setup
1. Create the app at https://discord.com/developers/applications
2. Bot tab → copy token → paste into `.env` as DISCORD_TOKEN
3. Bot tab → enable "Server Members Intent" and "Presence Intent"
4. General Information tab → copy Application ID → paste into `.env` as CLIENT_ID
5. OAuth2 → URL Generator → scopes: `bot`, `applications.commands`
   permissions: Send Messages, Embed Links, Manage Roles, View Channels
   → open the generated URL → invite to your server
6. Server Settings → Roles → drag the bot's role ABOVE the pic-perms role
   (if you skip this, /rep will fail to assign the role)
7. Fill in `WELCOME_CHANNEL_ID` in `config.js`

## Running it
```
npm install
npm run deploy   # registers /rep — only needs to run once, or after changing commands
npm start        # starts the bot
```

Keep the terminal window open — closing it stops the bot. For 24/7 uptime
you'll eventually want to host this somewhere (Railway, a VPS, etc.)
instead of running it on your own machine.
