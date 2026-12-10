module.exports = {
  name:'gpass',
  aliases:['genpassword','enc','encrypte','compile-py','run-py','compile-js','run-js','compile-c','run-c','compile-c++','run-c++'],
  run: async ({reply, ctx, text}) => {
    const used = ctx.message.text.slice(1).split(" ")[0].toLowerCase();
    if(used==='gpass'||used==='genpassword'){
      const chars="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%";
      let p=""; for(let i=0;i<16;i++) p+=chars[Math.floor(Math.random()*chars.length)];
      return reply(`🔐 Password:\n\`${p}\``);
    }
    if(used==='enc'||used==='encrypte'){
      if(!text) return reply("Use: .enc hello");
      return reply(`🔒 Encoded: ${Buffer.from(text).toString('base64')}`);
    }
    return reply(`💻 Coding: .${used} - send code after command.\nEx: .run-py print("hi")\nOnline runner coming, for now I explain code. Ask .ai to explain.`);
  }
};
