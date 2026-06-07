const fs=require('fs'); const path=require('path'); const lock=require('../utils/fileLock'); const {DATA_DIR, LOGS_DIR, SITES_DIR, BACKUPS_DIR}=require('../config/paths');
const defaults={
 users:[{id:'admin',username:'admin',role:'Owner'}], sites:[], deployments:[], jobs:[], templates:[], databases:[], domains:[], backups:[], backupPolicies:[], audit:[], security:{adminPath:'/adminpanel/',allowedIps:[],blockDirectPort:true,hideIndex:true,robotsNoIndex:true}, settings:{}, secrets:[], teams:[{id:'team_default',name:'Default Team'}], roles:[], apiTokens:[], webhooks:[], integrations:[], alerts:[], metrics:[], uptime:[], cron:[], smtp:[], sessions:[], notifications:[]
};
function init(){ [DATA_DIR,LOGS_DIR,SITES_DIR,BACKUPS_DIR,path.join(LOGS_DIR,'jobs'),path.join(LOGS_DIR,'deployments')].forEach(d=>fs.mkdirSync(d,{recursive:true})); for(const [k,v] of Object.entries(defaults)){ const f=file(k); if(!fs.existsSync(f)) write(k,v); } }
function file(name){ return path.join(DATA_DIR, `${name}.json`); }
function read(name){ initDirsOnly(); const f=file(name); if(!fs.existsSync(f)) return defaults[name] ?? []; try { return JSON.parse(fs.readFileSync(f,'utf8')||'null') ?? (defaults[name]??[]); } catch(e){ return defaults[name]??[]; } }
function initDirsOnly(){ [DATA_DIR,LOGS_DIR,SITES_DIR,BACKUPS_DIR].forEach(d=>fs.mkdirSync(d,{recursive:true})); }
function write(name,data){ initDirsOnly(); fs.writeFileSync(file(name), JSON.stringify(data,null,2)); if(['secrets','security'].includes(name)) fs.chmodSync(file(name),0o600); }
function update(name, fn){ return lock.run(()=>{ const data=read(name); const next=fn(data); write(name,next); return next; }); }
function id(prefix){ return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2,8)}`; }
module.exports={init,read,write,update,id,file};
