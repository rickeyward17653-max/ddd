const db=require('./jsonDb.service'); const secrets=require('./secret.service'); const audit=require('./audit.service');
function list(site,environment='production'){ return db.read('secrets').filter(x=>x.site===site&&x.environment===environment).map(x=>({key:x.key,value:secrets.masked(),masked:true,updatedAt:x.updatedAt})); }
function set(site,environment,key,value,actor='system'){ const row={site,environment,key,valueEncrypted:secrets.enc(value),masked:true,updatedAt:new Date().toISOString()}; db.update('secrets', a=>[row,...a.filter(x=>!(x.site===site&&x.environment===environment&&x.key===key))]); audit.add('env.set',actor,{site,environment,key}); return {key,value:secrets.masked(),masked:true}; }
function reveal(site,environment,key,actor='system'){ const row=db.read('secrets').find(x=>x.site===site&&x.environment===environment&&x.key===key); audit.add('env.reveal',actor,{site,environment,key}); return row?secrets.dec(row.valueEncrypted):null; }
function remove(site,environment,key){ db.update('secrets', a=>a.filter(x=>!(x.site===site&&x.environment===environment&&x.key===key))); }
module.exports={list,set,reveal,remove};
