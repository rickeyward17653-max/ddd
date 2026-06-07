const fs=require('fs'); const path=require('path'); const {SITES_DIR}=require('../config/paths'); const audit=require('./audit.service');
function root(site){ return path.join(SITES_DIR,site); }
function safe(site,p=''){ const base=root(site); const full=path.resolve(base,p||'.'); if(!full.startsWith(path.resolve(base))) throw new Error('Path traversal blocked'); return full; }
function list(site,p=''){ const dir=safe(site,p); if(!fs.existsSync(dir)) return []; return fs.readdirSync(dir,{withFileTypes:true}).map(d=>{ const st=fs.statSync(path.join(dir,d.name)); return {name:d.name,type:d.isDirectory()?'folder':'file',size:st.size,modifiedAt:st.mtime.toISOString()}; }); }
function read(site,p){ const f=safe(site,p); return fs.readFileSync(f,'utf8'); }
function write(site,p,content,actor='system'){ const f=safe(site,p); fs.mkdirSync(path.dirname(f),{recursive:true}); fs.writeFileSync(f,content); audit.add('file.write',actor,{site,p}); return true; }
function mkdir(site,p){ fs.mkdirSync(safe(site,p),{recursive:true}); return true; }
function remove(site,p,actor='system'){ fs.rmSync(safe(site,p),{recursive:true,force:true}); audit.add('file.delete',actor,{site,p}); }
module.exports={safe,list,read,write,mkdir,remove};
