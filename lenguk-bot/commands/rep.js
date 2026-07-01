const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const config = require('../config');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('rep')
    .setDescription('Check if you rep LengUK and claim your perms'),

  async execute(interaction) {
    // Discord bots cannot read a user's profile "About Me" bio — that field
    // isn't exposed by the API at all. Custom status IS readable, so that's
    // what gets checked here.
    const member = interaction.member;
    const presence =
      member.presence ?? interaction.guild.members.cache.get(interaction.user.id)?.presence;

    const customStatus = presence?.activities?.find(a => a.type === 4); // 4 = custom status
    const statusText = customStatus?.state ?? '';
    const isRepping = statusText.toLowerCase().includes(config.REP_KEYWORD.toLowerCase());

    if (!isRepping) {
      return interaction.reply({
        content: `couldn't find \`${config.REP_KEYWORD}\` in your custom status. Set your status to include it, then run \`/rep\` again.`,
        ephemeral: true,
      });
    }

    const role = interaction.guild.roles.cache.get(config.REP_ROLE_ID);
    if (!role) {
      return interaction.reply({ content: 'rep role is missing — ping an admin.', ephemeral: true });
    }

    if (member.roles.cache.has(config.REP_ROLE_ID)) {
      return interaction.reply({ content: 'you already have pic perms.', ephemeral: true });
    }

    try {
      await member.roles.add(role);
    } catch (err) {
      console.error(err);
      return interaction.reply({
        content: `couldn't assign the role — make sure the bot's role is positioned ABOVE @${role.name} in Server Settings > Roles.`,
        ephemeral: true,
      });
    }

    const confirmEmbed = new EmbedBuilder()
      .setColor(0x22c55e)
      .setDescription(`thank you for repping \`${config.REP_KEYWORD}\` 💜 ${member}\nyou now have **pic perms**`);

    return interaction.reply({ embeds: [confirmEmbed] });
  },
};
