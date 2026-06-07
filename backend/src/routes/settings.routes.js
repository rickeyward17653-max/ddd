const express=require('express'); const {requireAuth}=require('../middleware/auth'); const db=require('../services/jsonDb.service'); const router=express.Router(); router.use(requireAuth);
router.get('/settings',(req,res)=>res.json({ok:true,settings:db.read('settings')})); router.post('/settings',(req,res)=>{db.write('settings',{...db.read('settings'),...req.body});res.json({ok:true,settings:db.read('settings')})});
router.get('/security',(req,res)=>res.json({ok:true,security:db.read('security')}));
router.post('/security/admin-path',(req,res)=>{const s=db.read('security');s.adminPath=req.body.adminPath;db.write('security',s);res.json({ok:true,security:s})});
router.post('/security/allowed-ips',(req,res)=>{const s=db.read('security');s.allowedIps=req.body.allowedIps||[];db.write('security',s);res.json({ok:true,security:s})});
['apply-nginx','block-direct-port','hide-index'].forEach(a=>router.post(`/security/${a}`,(req,res)=>res.json({ok:true,message:'security action queued'})));
module.exports=router;
