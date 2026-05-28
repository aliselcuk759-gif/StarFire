const { Client, GatewayIntentBits } = require('discord.js');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers
  ]
});

client.on('ready', () => {
  console.log(`Bot aktif: ${client.user.tag}`);
});

client.on('guildMemberAdd', (member) => {
  const channel = member.guild.channels.cache.get('1509250305672347812');
  if (channel) {
    channel.send(`👋 Merhaba ${member.user.username}! Hoş geldiniz! 🎉`);
  }
});

client.login(process.env.TOKEN);
