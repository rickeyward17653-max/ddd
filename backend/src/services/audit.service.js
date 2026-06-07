const db=require('./jsonDb.service');
function add(action, actor='system', meta={}){ const row={id:db.id('audit'), ts:new Date().toISOString(), actor, action, meta}; db.update('audit', a=>[row,...a].slice(0,5000)); return row; }
module.exports={add};
