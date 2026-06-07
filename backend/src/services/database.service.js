const db=require('./jsonDb.service'); const jobs=require('./job.service');
function list(){ return db.read('databases'); }
function create(payload,actor='system'){ return jobs.create('database_create',payload,actor); }
function update(id,patch){ db.update('databases', a=>a.map(x=>x.id===id?{...x,...patch,updatedAt:new Date().toISOString()}:x)); return list().find(x=>x.id===id); }
function remove(id){ db.update('databases', a=>a.filter(x=>x.id!==id)); }
jobs.register('database_create', async(job,ctx)=>{ const p=job.payload; ctx.append('Create database metadata and run DB command on VPS adapter'); const row={id:db.id('db'),type:p.type||'mysql',name:p.name,user:p.user||`${p.name}_user`,host:p.host||'127.0.0.1',port:p.port||({mysql:3306,postgres:5432,redis:6379}[p.type]||3306),assignedSite:p.assignedSite||'',status:'running',createdAt:new Date().toISOString(),lastBackupAt:null}; db.update('databases', a=>[row,...a]); ctx.progress(80,'database-created'); });
function backup(id,actor='system'){ return jobs.create('database_backup',{id},actor); }
function restore(id,payload,actor='system'){ return jobs.create('database_restore',{id,...payload},actor); }
function rotate(id,actor='system'){ return jobs.create('database_rotate_password',{id},actor); }
module.exports={list,create,update,remove,backup,restore,rotate};
