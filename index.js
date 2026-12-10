const { Telegraf } = require('telegraf');
const fs = require('fs');
const path = require('path');
const config = require('./config');

const bot = new Telegraf(config.TOKEN);
global.commands = new Map();

const cmdPath = path.join(__dirname, 'commands');
fs.readdirSync(cmdPath).forEach(file => {
  if(!file.endsWith('.js')) return;
  const cmd = require(path.join(cmdPath, file));
  global.commands.set(cmd.name, cmd);
  (cmd.aliases||[]).forEach(a => global.commands.set(a, cmd));
});
console.log(`Loaded ${global.commands.size} aliases`);

const aichat = require('./commands/aichat');

bot.on('message', async (ctx) => {
  const text = ctx.message.text || ctx.message.caption || "";
  if(!text) return;

  // COMMANDS .menu .ai .slots etc
  if(text.startsWith(config.PREFIX)){
    const args = text.slice(1).trim().split(/ +/);
    const name = args.shift().toLowerCase();
    const cmd = global.commands.get(name);
    if(!cmd) return;
    try{ await cmd.run({ ctx, reply:(t)=>ctx.reply(t), args, text: args.join(" "), config, bot }); }
    catch(e){ ctx.reply("❌ Error: "+e.message); }
    return;
  }

  // NORMAL CHAT LIKE ME - private or tagged
  const isPrivate = ctx.chat.type === 'private';
  const isTagged = text.toLowerCase().includes('trick') || text.toLowerCase().includes('mark');
  if(isPrivate || isTagged){
    await ctx.sendChatAction('typing');
    const ans = await aichat.chat(ctx.from.id, text);
    return ctx.reply(ans);
  }
});

bot.launch();
console.log("✅ TRICK MARK MD TELEGRAM LIVE");
process.once('SIGINT', ()=>bot.stop('SIGINT'));
process.once('SIGTERM', ()=>bot.stop('SIGTERM'));
