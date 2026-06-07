const db=require('./jsonDb.service'); const jobs=require('./job.service');
function list(){ return db.read('backupPolicies'); }
function save(p){ const row={id:p.id||db.id('policy'),enabled:p.enabled!==false,createdAt:new Date().toISOString(),...p}; db.update('backupPolicies', a=>[row,...a.filter(x=>x.id!==row.id)]); return row; }
function remove(id){ db.update('backupPolicies', a=>a.filter(x=>x.id!==id)); }
function run(id,actor='system'){ return jobs.create('backup_policy_run',{id},actor); }
module.exports={list,save,remove,run};
