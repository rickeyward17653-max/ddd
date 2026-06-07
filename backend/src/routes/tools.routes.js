const express=require('express'); const {requireAuth}=require('../middleware/auth'); const jobs=require('../services/job.service'); const router=express.Router(); router.use(requireAuth);
['test','reload','restart'].forEach(a=>router.post(`/tools/nginx/${a}`,(req,res)=>res.json({ok:true,job:jobs.create('nginx_'+a,{},req.session.user.username)})));
router.get('/tools/nginx/logs',(req,res)=>res.json({ok:true,logs:'nginx logs adapter'}));
router.get('/tools/docker/containers',(req,res)=>res.json({ok:true,containers:[]})); router.get('/tools/docker/usage',(req,res)=>res.json({ok:true,usage:{}}));
['restart','prune'].forEach(a=>router.post(`/tools/docker/${a}`,(req,res)=>res.json({ok:true,job:jobs.create('docker_'+a,{},req.session.user.username)})));
router.get('/tools/firewall/status',(req,res)=>res.json({ok:true,status:'ufw adapter'})); ['allow','deny','apply-safe-rules'].forEach(a=>router.post(`/tools/firewall/${a}`,(req,res)=>res.json({ok:true,job:jobs.create('firewall_'+a,{port:req.body.port},req.session.user.username)})));
router.get('/tools/processes',(req,res)=>res.json({ok:true,processes:[]}));
module.exports=router;
