const config = require('../config');
function getMenu(user, speed){
return `╭━━━〔 ✦ ${config.BOT_NAME} ✦ 〕━━━╮
┃  𝙎𝙈𝘼𝙍𝙏 𝙒𝙃𝘼𝙏𝙎𝘼𝙋𝙋 𝘾𝙊𝙈𝙈𝘼𝙉𝘿 𝘾𝙀𝙉𝙏𝙀𝙍  ┃
╰━━━━━━━━━━━━━━━━━━━━━━━━━━━━╯

┌─〔 𝗟𝗜𝗩𝗘 𝗦𝗧𝗔𝗧𝗨𝗦 〕──────────────┐
│ ◈ User    : ${user}
│ ◈ Mode    : ${config.MODE}
│ ◈ Speed   : ${speed} ms
│ ◈ Prefix  : ${config.PREFIX}
│ ◈ Modules : ${global.commands.size}
└─────────────────────────────┘

┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈
╭─〔 🤖 𝘼𝙄 〕─⟦ 225 ⟧
│ ✫ Ai, Llama, Gpt, Chatgpt, Gemini, Ai2, Vision, Imgai, Analyze, Define, Google, Image, Img, Imagine, Createimage, Dalle, Summarize, Proofread, Fixgrammar, Blackbox, Chatbot, Groq, Deepseek, Claude, Copilot, Metaai, Mistral, Qwen, Gpt4, Gpt5, Perplexity, Etc...
╰─────────────────────────────╯
┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈
╭─〔 🎭 𝘾𝙊𝘿𝙄𝙉𝙂 〕─⟦ 12 ⟧
│ ◎ Enc, Encrypte, Gpass, Genpassword, Compile-py, Run-py, Compile-js, Run-js, Compile-c, Run-c, Compile-c++, Run-c++
╰─────────────────────────────╯
┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈
╭─〔 🔃 𝘾𝙊𝙉𝙑𝙀𝙍𝙏𝙀𝙍 〕─⟦ 54 ⟧
│ ◈ Topdf, Pdf, Makepdf, Img2pdf, Text2pdf, Toexcel, Toword, Tovideo, Mp4, Toaudio, Toimg, Ocr, Readtext, Attp, Carbon, Totext, Stt, Togif, Gif, Tosticker, Tomp4, Tovn, Vnote
╰─────────────────────────────╯
┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈
╭─〔 📥 𝘿𝙊𝙒𝙉𝙇𝙊𝘼𝘿𝙎 〕─⟦ 54 ⟧
│ ✦ Ytsearch, Play, Yta, Ytmp3, Video, Ytv, Ytmp4, Spotify, Shazam, Insta, Igdl, Instagram, Igstory, Tikdl, Tiktok, Twitter, Xdl, Fbdl, Facebook, Pindl, Lyrics, Movie, Apk
╰─────────────────────────────╯
┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈
╭─〔 ❄️ 𝙀𝙁𝙁𝙀𝘾𝙏𝙎 〕─⟦ 29 ⟧
│ ✪ Glitch, Metallic, Ice, Snow, Matrix, Neon, Silver, Candy, Frost, Devil, Typography, Purple, Thunder, Leaves, Hacker, Sand, Dragonball, Naruto, Graffiti, Gold
╰─────────────────────────────╯
┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈
╭─〔 👑 𝙊𝙒𝙉𝙀𝙍 〕─⟦ 333 ⟧
│ ✥ Settings, Mode, Prefix, Broadcast, Restart, Update, Block, Unblock, Blocklist, Addsudo, Delsudo, Sudolist, Setbotname, Setprefix, Setowner, Shutdown, Botstatus, Health, Etc...
╰─────────────────────────────╯
┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈
╭─〔 ⚽️ 𝙁𝙊𝙊𝙏𝘽𝘼𝙇𝙇 〕─⟦ 35 ⟧
│ ❅ Epl, Premierleague, Laliga, Bundesliga, Ligue1, Seriea, Ucl, Uefa, Fifa, Worldcup, Eplscorers, Topscorers
╰─────────────────────────────╯
┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈
╭─〔 🎆 𝙈𝙀𝘿𝙄𝘼 〕─⟦ 78 ⟧
│ ◇ Poster, Makeposter, Blur, Greyscale, Invert, Coverart, Sticker, Take, Steal, Mix, Emojimix, Write, Retrieve, Botpp, Getpp, Removebg, Upscale, Enhance, Save, Forward, Circle, Changespeed, Reverse, Bass, Nightcore, Slow, Statusall
╰─────────────────────────────╯
┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈
╭─〔 📌 𝙂𝘼𝙈𝙀𝙎 〕─⟦ 56 ⟧
│ ✠ Daily, Claim, Balance, Coins, Leaderboard, Trivia, Quiz, Blackjack, Chess, Dare, Hangman, Memory, Numberguess, Runner, Slots, Snake, Tetris, Truth, Tictactoe, Wordle
╰─────────────────────────────╯
┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈
╭─〔 👥 𝙂𝙍𝙊𝙐𝙋 〕─⟦ 246 ⟧
│ ✧ Tagall, Add, Approve, Reject, Remove, Kick, Promote, Demote, Close, Mute, Open, Unmute, Link, Revoke, Newlink, Subject, Desc, Hidetag, Tag, Gcinfo, Poll, Vcf, Groupvcf, Addbadword, Antibadword, Antilink, Etc...
╰─────────────────────────────╯

> ${config.FOOTER}`;
}
module.exports = { getMenu };
