// Edit these values for your server. None of these are secret —
// your bot token goes in .env instead, never here.

module.exports = {
  // The channel where the welcome embed gets posted when someone joins.
  // Right-click the channel in Discord > Copy Channel ID (needs Developer Mode on).
  WELCOME_CHANNEL_ID: 'PUT_WELCOME_CHANNEL_ID_HERE',

  // Pulled from the links you shared:
  CHAT_CHANNEL_ID: '1466829685504610430',
  ROLES_CHANNEL_ID: '1414559746110783518',
  COLOURS_CHANNEL_ID: '1521565110449999992',
  LAW_CHANNEL_ID: '1343349745573171220',

  // Role granted by /rep
  REP_ROLE_ID: '1414350671184134256',

  // Word the bot looks for in a member's custom status
  REP_KEYWORD: 'lenguk',

  // Welcome embed accent color (hex)
  ACCENT_COLOR: 0xA855F7,
};
