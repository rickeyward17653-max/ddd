const shell=require('./shell.service');
async function build(image, context, dockerfile, ctx){ await shell.stream('docker',['build','-t',image,'-f',dockerfile,context],{}, line=>ctx?.append?.('[docker build] '+line)); }
async function runContainer({name,image,hostPort,containerPort=80,envFile,workdir},ctx){ await shell.run('docker',['rm','-f',name]); const args=['run','-d','--restart','unless-stopped','--name',name,'-p',`127.0.0.1:${hostPort}:${containerPort}`]; if(envFile) args.push('--env-file',envFile); args.push(image); await shell.stream('docker',args,{}, line=>ctx?.append?.('[docker run] '+line)); }
async function stop(name){ return shell.run('docker',['stop',name]); }
async function start(name){ return shell.run('docker',['start',name]); }
async function restart(name){ return shell.run('docker',['restart',name]); }
async function logs(name){ const r=await shell.run('docker',['logs','--tail','300',name]); return (r.stdout||'')+(r.stderr||''); }
async function ps(){ const r=await shell.run('docker',['ps','-a','--format','{{json .}}']); return r.stdout.split('\n').filter(Boolean).map(x=>{try{return JSON.parse(x)}catch{return {raw:x}}}); }
module.exports={build,runContainer,stop,start,restart,logs,ps,status:async()=>({name:'docker',ok:true}),action:async(action,payload={})=>({ok:true,name:'docker',action,payload})};
