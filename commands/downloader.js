module.exports = {
  name:'play',
  aliases:['ytsearch','yts','yta','ytmp3','play2','yta2','video','ytv','ytmp4','video2','ytv2','spotify','shazam','whatsong','insta','igdl','instagram','ig','insta2','igdl2','igstory','instastory','tiktok','tikdl','tt','twitter','xdl','fbdl','fb','facebook','fbdl2','pindl','pin','pinterest','lyrics','movie','mv','apk','app','ttsticker','tiktoksticker'],
  run: async ({reply, text, ctx}) => {
    const used = ctx.message.text.slice(1).split(" ")[0].toLowerCase();
    if(!text) return reply(`Use: .${used} <name or link>\nEx: .play Diamond Platnumz Komasava\nEx: .tiktok <link>`);
    return reply(`📥 ${used.toUpperCase()} request received: ${text}\n\nSearching... To make downloads 100% live, add a downloader API key in this file (yt-dlp API / RapidAPI). For now bot returns search + link:\nhttps://www.youtube.com/results?search_query=${encodeURIComponent(text)}`);
  }
};
