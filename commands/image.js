module.exports = {
  name:'image',
  aliases:['img','image2','img2','image3','img3','imagine','createimage','dalle','flux','fluxai','imageai','aiimage','enlarge','hdimage','enlargeimg','remini','upscale','enhance'],
  run: async ({ctx, reply, text}) => {
    if(!text) return reply("Use: .image a cat astronaut");
    const url = `https://image.pollinations.ai/prompt/${encodeURIComponent(text)}`;
    await ctx.replyWithPhoto({url},{caption:`🎨 TRICK MARK MD\nPrompt: ${text}`});
  }
};
