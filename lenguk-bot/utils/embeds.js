const { EmbedBuilder } = require('discord.js');
const config = require('../config');

function buildWelcomeEmbed(member) {
  return new EmbedBuilder()
    .setColor(config.ACCENT_COLOR)
    .setAuthor({ name: 'LengUK', iconURL: member.guild.iconURL() ?? undefined })
    .setTitle('Welcome to LengUK ✦')
    .setDescription(
      [
        `➜ come chat with us in <#${config.CHAT_CHANNEL_ID}>`,
        `➜ unlock colours, shades & traits in <#${config.ROLES_CHANNEL_ID}> <#${config.COLOURS_CHANNEL_ID}>`,
        `➜ rep \`${config.REP_KEYWORD}\` in your status for pic perms & boost for staff and exclusive perks`,
        `➜ active members only`,
      ].join('\n')
    )
    .addFields({ name: '\u200b', value: `📄 <#${config.LAW_CHANNEL_ID}>`, inline: true })
    .setThumbnail(member.user.displayAvatarURL())
    .setFooter({ text: `member #${member.guild.memberCount} / LengUK` })
    .setTimestamp();
}

module.exports = { buildWelcomeEmbed };
