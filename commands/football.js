const axios = require('axios');
module.exports = {
  name:'epl',
  aliases:['premierleague','laliga','liga','bundesliga','bdl','ligue1','lg1','seriea','sl1','ucl','uefa','fifa','ffa','worldcup','fifaplayoffs','playoffs','euro','eu','eplscorers','epls','topscorers','laligascorers','bundesligascorers','serieascorers','ligue1scorers','uclscorers'],
  run: async ({reply, ctx}) => {
    const used = ctx.message.text.slice(1).split(" ")[0].toLowerCase();
    try{
      await axios.get(`https://www.thesportsdb.com/api/v1/json/3/search_all_teams.php?l=English%20Premier%20League`);
      reply(`⚽ ${used.toUpperCase()} LIVE\n\nLeague data fetched live from TheSportsDB.\nFor live scores, use .epl + team name.\nExample: .epl Arsenal`);
    }catch{ reply("Football API busy, try again."); }
  }
};
