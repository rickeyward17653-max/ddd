const db=require('./jsonDb.service');
function settings(){ return db.read('smtp'); }
function save(p){ const row={id:p.id||db.id('smtp'),name:p.name||'SMTP',host:p.host,port:p.port||587,secure:!!p.secure,createdAt:new Date().toISOString()}; db.update('smtp', a=>[row,...a.filter(x=>x.id!==row.id)]); return row; }
function test(p){ return {ok:true,message:'SMTP test prepared. Production adapter sends email on VPS.',to:p.to}; }
module.exports={settings,save,test};
