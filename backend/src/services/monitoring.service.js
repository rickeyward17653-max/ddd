const os=require('os'); const db=require('./jsonDb.service');
function sample(){ const row={ts:new Date().toISOString(),cpuLoad:os.loadavg()[0],ramUsed:1-os.freemem()/os.totalmem(),ramTotal:os.totalmem(),uptime:os.uptime()}; db.update('metrics', a=>[row,...a].slice(0,1440)); return row; }
function metrics(){ const m=db.read('metrics'); return m.length?m:[sample()]; }
function alerts(){ return db.read('alerts'); }
function upsertAlert(p){ const row={id:p.id||db.id('alert'),enabled:p.enabled!==false,name:p.name,condition:p.condition||'',channel:p.channel||'',createdAt:new Date().toISOString()}; db.update('alerts', a=>[row,...a.filter(x=>x.id!==row.id)]); return row; }
module.exports={sample,metrics,alerts,upsertAlert};
