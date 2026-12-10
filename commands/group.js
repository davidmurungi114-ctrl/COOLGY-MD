module.exports = {
  name:'tagall',
  aliases:['tag','all','hidetag','tagall','poll','link','gclink','grouplink','promote','p','demote','d','kick','remove','k','mute','close','open','unmute','subject','desc','gcinfo','gcprofile','vcf','groupvcf','add','approve','reject','leave','del','revoke','newlink','resetlink','setgcicon','setpp','antilink','antibot','antibadword','addbadword'],
  run: async ({ctx, reply}) => {
    const used = ctx.message.text.slice(1).split(" ")[0].toLowerCase();
    if(ctx.chat.type==='private') return reply("Use this in a group.");
    if(['tagall','tag','all','hidetag'].includes(used)) return reply(`📣 TRICK MARK MD calling all members!`);
    if(['link','gclink','grouplink'].includes(used)) return reply(`🔗 Make bot ADMIN to get group link.`);
    if(['poll'].includes(used)) return reply(`📊 Poll: Reply .poll Question | Option1 | Option2`);
    return reply(`Group command .${used} received. Make bot ADMIN to use kick/promote/mute live on Telegram.`);
  }
};
