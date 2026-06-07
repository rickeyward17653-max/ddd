const crypto=require('crypto'); const db=require('./jsonDb.service');
const key=crypto.createHash('sha256').update(process.env.SESSION_SECRET||'dev-secret').digest();
function enc(v){ const iv=crypto.randomBytes(12); const c=crypto.createCipheriv('aes-256-gcm',key,iv); const e=Buffer.concat([c.update(String(v),'utf8'),c.final()]); return Buffer.concat([iv,c.getAuthTag(),e]).toString('base64'); }
function dec(v){ const b=Buffer.from(v,'base64'); const iv=b.subarray(0,12), tag=b.subarray(12,28), e=b.subarray(28); const c=crypto.createDecipheriv('aes-256-gcm',key,iv); c.setAuthTag(tag); return Buffer.concat([c.update(e),c.final()]).toString('utf8'); }
function masked(){ return '••••••••'; }
module.exports={enc,dec,masked};
