const { getMenu } = require('../lib/menu');
module.exports = { name:'menu', aliases:['help','commands','list','aimenu','aihelp'],
run: async ({ctx, reply}) => {
  const s = Date.now();
  reply(getMenu(ctx.from.first_name, Date.now()-s));
}};
