const jobs=require('./job.service');
function install(payload,actor='system'){ return jobs.create('wordpress_install',payload,actor); }
jobs.register('wordpress_install', async(job,ctx)=>{ ctx.append('Prepare WordPress docker + database + wp-cli workflow'); ctx.progress(40,'database'); ctx.append('On VPS this installs WordPress via wp-cli adapter.'); ctx.progress(90,'wordpress-ready'); });
function action(site,action,payload={},actor='system'){ return jobs.create('wordpress_'+action,{site,...payload},actor); }
module.exports={install,action};
