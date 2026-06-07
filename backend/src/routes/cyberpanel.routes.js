const express=require('express'); const {requireAuth}=require('../middleware/auth'); const jobs=require('../services/job.service'); const router=express.Router(); router.use(requireAuth);
router.get('/cyberpanel/status',(req,res)=>res.json({ok:true,status:{installed:false,port8090:false,service:'unknown',note:'CyberPanel is optional integration'}}));
['install','start','stop','restart','repair','reset-password'].forEach(a=>router.post(`/cyberpanel/${a}`,(req,res)=>res.json({ok:true,job:jobs.create('cyberpanel_'+a.replace(/-/g,'_'),req.body,req.session.user.username)})));
router.get('/cyberpanel/logs',(req,res)=>res.type('text/plain').send('CyberPanel logs adapter.'));
module.exports=router;
