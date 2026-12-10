const axios = require('axios');
const history = new Map();
const SYSTEM = `You are TRICK MARK MD, friendly funny smart Telegram bot made by Vinnie. Talk like cool Ugandan bro - use bro, say less, emojis sometimes, stay helpful. Answer short, clear, mobile friendly. If user speaks Luganda/Swahili/English answer same language. You are NOT Meta AI.`;
module.exports = {
  name:'ai',
  aliases:['llama','gpt','chatgpt','gemini','ai2','vision','imgai','analyze','define','google','summarize','summarise','summary','tldr','proofread','fixgrammar','grammar','correct','blackbox','chatbot','wolf','aichat','chatglm','glm','glm4','gpt4','openai','claudeai','claude','anthropic','codellama','codeai','cohere','copilot','deepseek','deep','dseek','groq','groqai','kimi','metai','meta','askmeta','mistral','mixtral','neural','perplexity','plex','askweb','qwen','qwenai','solar','suno','venice','wizard','yi','zephyr','gpt5','ai5','askgpt','llamaai','geminiai','gemi','gemma','gemmaai','chat','talk','ask','bro','trick','mark','vision2','imgai2','analyze2','geminivision','llamavision','describe','whatisthis'],
  async chat(userId, userText){
    if(!history.has(userId)) history.set(userId, []);
    const h = history.get(userId);
    h.push({role:'user', content:userText});
    if(h.length>12) h.splice(0,h.length-12);
    const prompt = SYSTEM+"\n\n"+h.map(m=>`${m.role}: ${m.content}`).join("\n")+"\nassistant:";
    try{
      const r = await axios.get(`https://text.pollinations.ai/${encodeURIComponent(prompt)}`,{timeout:30000});
      let reply = typeof r.data==='string'?r.data:JSON.stringify(r.data);
      reply = reply.slice(0,3500);
      h.push({role:'assistant', content:reply});
      return reply;
    }catch{ return "Aah bro my brain lagged 😅 try again."; }
  },
  run: async ({reply, text, ctx}) => {
    if(!text) return reply("Yo bro I'm here 👊 Ask me anything.\nEx: .ai who is Ronaldo?\nOr just chat me normally.");
    const ans = await module.exports.chat(ctx.from.id, text);
    reply(ans);
  }
};
