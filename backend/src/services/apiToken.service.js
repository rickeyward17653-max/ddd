const crypto=require('crypto'); const db=require('./jsonDb.service');
function list(){ return db.read('apiTokens').map(t=>({...t,token:undefined,tokenPreview:t.tokenPreview})); }
function create(p){ const token='mpp_'+crypto.randomBytes(24).toString('hex'); const row={id:db.id('tok'),name:p.name||'API Token',permissions:p.permissions||[],tokenHash:crypto.createHash('sha256').update(token).digest('hex'),tokenPreview:token.slice(0,10)+'...',createdAt:new Date().toISOString()}; db.update('apiTokens', a=>[row,...a]); return {...row,token}; }
function remove(id){ db.update('apiTokens', a=>a.filter(t=>t.id!==id)); }
module.exports={list,create,remove};
