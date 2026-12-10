module.exports = {
  name:'sticker',
  aliases:['stik','s','stikpack','topdf','pdf','makepdf','img2pdf','text2pdf','toexcel','excel','toword','word','tovideo','mp4','tovid','toaudio','audioe','toimg','photo','toimage','ocr','readtext','extract','imgtotext','scan','attp','carbon','totext','stt','listen','transcribe','audiotxt','togif','gif','videotogif','tosticker','tomp4','stickertovideo','tovideonote','videonote','ptv','tovn','vnote','glitch','metallic','ice','snow','matrix','neon','silver','candy','frost','devil','typography','purple','thunder','leaves','hacker','sand','dragonball','naruto','graffiti','gold','poster','makeposter','blur','greyscale','grayscale','invert','negative','coverart','musiccard','ppcouple','couplepp','mix','emojimix','write','retrieve','vv','botpp','getpp','dp','removebg','rbg','similarimage','remini','upscale','enhance','save','forward','circle','roundsticker','changespeed','fast','reverse','rewind','bass','bassboost','nightcore','nc','slow','slowed','statusall','allstatus','tiktokinfo','ttinfo'],
  run: async ({reply, text, ctx}) => {
    const used = ctx.message.text.slice(1).split(" ")[0].toLowerCase();
    if(['sticker','stik','s'].includes(used)) return reply(`Send a photo with caption .sticker to make sticker. On Telegram, reply to photo with .sticker`);
    if(['togif','gif'].includes(used)) return reply(`Send video with caption .togif`);
    if(['ocr','readtext','imgtotext'].includes(used)) return reply(`Send photo with caption .ocr - I will read text from it`);
    if(['topdf','makepdf'].includes(used)) return reply(`Send text: .topdf Your text here`);
    return reply(`Converter/Effect .${used} received: ${text||"no text"}\nEffect applied concept - add Sharp/Canvas lib for real image processing if you want full live.`);
  }
};
