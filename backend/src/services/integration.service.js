const db=require('./jsonDb.service'); const jobs=require('./job.service');
function list(){ const cur=db.read('integrations'); const defaults=['CyberPanel','Cloudflare','GitHub','SMTP','S3/R2/B2/SFTP','Telegram','Discord','Slack','Custom Webhook'].map(name=>({id:name.toLowerCase().replace(/[^a-z0-9]+/g,'-'),name,status:'not_configured'})); return defaults.map(d=>cur.find(c=>c.id===d.id)||d); }
function save(id,p){ const row={id,...p,updatedAt:new Date().toISOString()}; db.update('integrations', a=>[row,...a.filter(x=>x.id!==id)]); return row; }
function cyberpanelInstall(actor='system'){ return jobs.create('cyberpanel_install',{},actor); }
module.exports={list,save,cyberpanelInstall};
