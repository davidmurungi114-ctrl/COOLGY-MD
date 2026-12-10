const bal = new Map();
module.exports = {
  name:'slots',
  aliases:['slot','spin','daily','claim','dailyreward','balance','bal','coins','wallet','leaderboard','lb','top','trivia','quiz','ans','answer','blackjack','21','chess','ch','dare','hangman','hm','memory','mm','numberguess','ng','guessnumber','runner','run','dino','snake','snk','tetris','blocks','truth','t','tictactoe','ttt','xoxo','wordle'],
  run: async ({ctx, reply}) => {
    const used = ctx.message.text.slice(1).split(" ")[0].toLowerCase();
    const id = ctx.from.id;
    if(['daily','claim','dailyreward'].includes(used)){ bal.set(id,(bal.get(id)||0)+100); return reply(`🎁 Daily +100 coins\nBalance: ${bal.get(id)}`); }
    if(['balance','bal','coins','wallet'].includes(used)) return reply(`💰 Balance: ${bal.get(id)||0} coins`);
    if(['trivia','quiz'].includes(used)) return reply(`🧠 Trivia: What is 2+2?\nAnswer with .ans 4`);
    if(used==='ans'||used==='answer') return reply(`✅ Correct if you said 4!`);
    if(['dare','truth'].includes(used)) return reply(used==='dare'?"😈 Dare: Send a voice note saying 'TRICK MARK MD is the best'":"😏 Truth: Who is your crush? 👀");
    if(['tictactoe','ttt'].includes(used)) return reply(`❌⭕ TicTacToe\n❌ | ⭕ | ❌\n---|---|---\n⭕ | ❌ | ⭕\nUse .ttt to play again`);
    const em=["🍒","🍋","⭐","🔥","💎","7️⃣"];
    const a=em[Math.floor(Math.random()*em.length)], b=em[Math.floor(Math.random()*em.length)], c=em[Math.floor(Math.random()*em.length)];
    reply(`🎰 SLOTS\n| ${a} | ${b} | ${c} |\n${a===b&&b===c?"🎉 JACKPOT!":"Try again"}`);
  }
};
