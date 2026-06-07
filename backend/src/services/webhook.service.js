const db=require('./jsonDb.service');
function list(){ return db.read('webhooks'); }
function save(p){ const row={id:p.id||db.id('wh'),url:p.url,events:p.events||[],enabled:p.enabled!==false,createdAt:new Date().toISOString()}; db.update('webhooks', a=>[row,...a.filter(x=>x.id!==row.id)]); return row; }
function remove(id){ db.update('webhooks', a=>a.filter(x=>x.id!==id)); }
function test(id){ return {ok:true,message:'Webhook test queued',id}; }
module.exports={list,save,remove,test};
