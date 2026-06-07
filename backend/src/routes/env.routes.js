const express=require('express'); const {requireAuth}=require('../middleware/auth'); const env=require('../services/env.service');
const router=express.Router(); router.use(requireAuth);
router.get('/sites/:name/env/:environment',(req,res)=>res.json({ok:true,vars:env.list(req.params.name,req.params.environment)}));
router.post('/sites/:name/env/:environment',(req,res)=>res.json({ok:true,var:env.set(req.params.name,req.params.environment,req.body.key,req.body.value,req.session.user.username)}));
router.put('/sites/:name/env/:environment/:key',(req,res)=>res.json({ok:true,var:env.set(req.params.name,req.params.environment,req.params.key,req.body.value,req.session.user.username)}));
router.delete('/sites/:name/env/:environment/:key',(req,res)=>{env.remove(req.params.name,req.params.environment,req.params.key);res.json({ok:true})});
router.post('/sites/:name/env/:environment/reveal/:key',(req,res)=>res.json({ok:true,key:req.params.key,value:env.reveal(req.params.name,req.params.environment,req.params.key,req.session.user.username)}));
router.post('/sites/:name/env/sync',(req,res)=>res.json({ok:true,message:'sync prepared'}));
module.exports=router;
