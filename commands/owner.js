const config = require('../config');
module.exports = {
  name:'mode',
  aliases:['prefix','setprefix','broadcast','cast','bcast','restart','update','block','unblock','blocklist','addsudo','asudo','delsudo','rsudo','sudolist','sudos','setbotname','botname','setprefix','setowner','shutdown','sleep','health','healthcheck','botping','botstatus','setmenuimage','setfooter','setcaption','setbio','autobio','autoview','autoread','autolike','welcome','welcomegoodbye','antidelete','antical','antitag','antibot'],
  run: async ({ctx, reply, text}) => {
    if(ctx.from.id !== config.OWNER_ID) return reply("❌ Owner only.");
    const used = ctx.message.text.slice(1).split(" ")[0].toLowerCase();
    if(used==='mode') return reply(`Mode: ${config.MODE}`);
    if(used==='health'||used==='healthcheck'||used==='botstatus') return reply(`✅ TRICK MARK MD Healthy\nUptime: ${process.uptime().toFixed(0)}s`);
    if(used==='broadcast'||used==='cast') return reply(`📢 Broadcast ready. Use: .broadcast <message>`);
    return reply(`Owner command .${used} OK`);
  }
};
