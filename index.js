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
  const channel = member.guild.systemChannel;
  if (channel) {
    channel.send(`👋 Merhaba ${member.user.username}! Hoş geldiniz! 🎉`);
  }
});

client.login('MTUwOTU3MzY0OTM3NDY0MjM1MA.GCfdAN.hdepmqS95HL37e427lvDXxTbmFj-Xg_8Zn6ook');
