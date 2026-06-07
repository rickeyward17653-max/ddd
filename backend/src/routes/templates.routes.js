const express=require('express'); const {requireAuth}=require('../middleware/auth'); const tpl=require('../services/template.service');
const router=express.Router(); router.use(requireAuth);
router.get('/templates',(req,res)=>res.json({ok:true,templates:tpl.list()}));
router.get('/templates/:id',(req,res)=>res.json({ok:true,template:tpl.get(req.params.id)}));
router.post('/templates/:id/deploy',(req,res)=>res.json({ok:true,job:tpl.deploy(req.params.id,req.body,req.session.user.username)}));
module.exports=router;
