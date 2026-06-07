const db=require('./jsonDb.service'); const jobs=require('./job.service');
function list(site){ return db.read('cron').filter(c=>c.site===site); }
function save(site,p){ const row={id:p.id||db.id('cron'),site,enabled:p.enabled!==false,status:'idle',createdAt:new Date().toISOString(),...p}; db.update('cron', a=>[row,...a.filter(x=>x.id!==row.id)]); return row; }
function remove(id){ db.update('cron', a=>a.filter(x=>x.id!==id)); }
function run(id,actor='system'){ return jobs.create('cron_run',{id},actor); }
module.exports={list,save,remove,run};
