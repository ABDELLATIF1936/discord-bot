const { Client, GatewayIntentBits } = require('discord.js');

// Création du client Discord
const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers
  ]
});

// Quand le bot se connecte
client.on('ready', () => {
  console.log(`🤖 Bot connecté : ${client.user.tag}`);
});

// Quand un nouveau membre rejoint
client.on('guildMemberAdd', member => {

  // Nom du salon de bienvenue
  const channel = member.guild.channels.cache.find(
    ch => ch.name === '👋│bienvenue'
  );

  if (!channel) return;

  // Message de bienvenue motivant
  channel.send(`
👋 **مرحبا ${member.user.username} !**

💪 **Bienvenue dans notre team !**  
🚀 Ici, on croit que **les efforts paient toujours** et que **chaque petit pas compte**.  

🔥 On est super contents de t'avoir avec nous ! Let's go pour de grandes aventures ensemble !
`);
});

// Connexion du bot à Discord
client.login(process.env.DISCORD_TOKEN);

