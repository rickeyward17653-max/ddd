const fs=require('fs'); const path=require('path'); const db=require('./jsonDb.service'); const audit=require('./audit.service'); const {LOGS_DIR}=require('../config/paths');
const handlers={};
function register(type, handler){ handlers[type]=handler; }
function logFile(id){ const dir=path.join(LOGS_DIR,'jobs'); fs.mkdirSync(dir,{recursive:true}); return path.join(dir,`${id}.log`); }
function append(id,line){ fs.appendFileSync(logFile(id),`[${new Date().toISOString()}] ${line}\n`); }
function create(type,payload={},actor='system'){ const job={id:db.id('job'),type,payload,status:'queued',progress:0,steps:[],createdAt:new Date().toISOString(),updatedAt:new Date().toISOString(),logFile:logFile('tmp')}; job.logFile=logFile(job.id); db.update('jobs', a=>[job,...a]); audit.add('job.created',actor,{id:job.id,type}); setTimeout(()=>run(job.id),50); return job; }
function get(id){ return db.read('jobs').find(j=>j.id===id); }
function set(id,patch){ db.update('jobs', jobs=>jobs.map(j=>j.id===id?{...j,...patch,updatedAt:new Date().toISOString()}:j)); return get(id); }
function checkCancel(id){ const j=get(id); if(j?.status==='cancelled') throw new Error('Job cancelled'); }
async function run(id){ let job=get(id); if(!job||job.status!=='queued') return; set(id,{status:'running',startedAt:new Date().toISOString(),progress:5}); append(id,`Job ${job.type} started`); try{ const h=handlers[job.type]||defaultHandler; await h(job, {append:(s)=>append(id,s), checkCancel:()=>checkCancel(id), progress:(p,step)=>{ const cur=get(id)||{}; set(id,{progress:p,steps:step?[...(cur.steps||[]),{name:step,at:new Date().toISOString()}]:(cur.steps||[])}); }}); if(get(id)?.status==='cancelled') return; set(id,{status:'success',finishedAt:new Date().toISOString(),progress:100}); append(id,'Job success'); audit.add('job.success','system',{id,type:job.type}); } catch(e){ if(get(id)?.status==='cancelled') return; set(id,{status:'failed',finishedAt:new Date().toISOString(),error:String(e.message||e)}); append(id,'Job failed: '+String(e.stack||e)); audit.add('job.failed','system',{id,error:String(e.message||e)}); } }
async function defaultHandler(job,ctx){ ctx.append('No specialized handler registered; metadata job completed.'); }
function logs(id){ const f=logFile(id); return fs.existsSync(f)?fs.readFileSync(f,'utf8'):''; }
function cancel(id, actor='system'){ const job=get(id); if(!job) return null; if(['success','failed','cancelled'].includes(job.status)) return job; append(id,'Cancel requested'); audit.add('job.cancelled',actor,{id}); return set(id,{status:'cancelled'}); }
function retry(id, actor='system'){ const old=get(id); if(!old) return null; return create(old.type,old.payload,actor); }
module.exports={register,create,get,set,logs,cancel,retry,append};
