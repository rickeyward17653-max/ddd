const db=require('./jsonDb.service');
const permissions=['site:create','site:deploy','site:delete','site:rollback','domain:manage','ssl:manage','database:manage','backup:create','backup:restore','file:manage','env:manage','logs:view','security:manage','team:manage','system:manage','integration:manage'];
function users(){ return db.read('users').map(u=>({...u,passwordHash:undefined})); }
function addUser(p){ const row={id:db.id('user'),username:p.username,email:p.email||'',role:p.role||'Viewer',createdAt:new Date().toISOString()}; db.update('users', a=>[row,...a]); return row; }
function roles(){ return ['Owner','Admin','Developer','Operator','Security','Viewer','Client'].map(r=>({name:r,permissions:r==='Owner'?permissions:permissions.filter(p=>!p.includes('team'))})); }
function quota(){ return db.read('settings').quota||{teamId:'team_default',maxSites:50,maxDomains:100,maxDatabases:50,maxBackups:200,maxStorageGb:200,canUseStaging:true,canUsePreview:true,canUseFileManager:true,canUseApiTokens:true}; }
function setQuota(q){ const s=db.read('settings'); s.quota={...quota(),...q}; db.write('settings',s); return s.quota; }
module.exports={users,addUser,roles,permissions,quota,setQuota};
