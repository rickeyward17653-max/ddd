const express=require('express'); const {requireAuth}=require('../middleware/auth'); const wh=require('../services/webhook.service'); const router=express.Router(); router.use(requireAuth);
router.get('/webhooks',(req,res)=>res.json({ok:true,webhooks:wh.list()})); router.post('/webhooks',(req,res)=>res.json({ok:true,webhook:wh.save(req.body)})); router.delete('/webhooks/:id',(req,res)=>{wh.remove(req.params.id);res.json({ok:true})}); router.post('/webhooks/test',(req,res)=>res.json(wh.test(req.body.id)));
router.get('/openapi.json',(req,res)=>res.json({openapi:'3.0.0',info:{title:'Multi Panel Pro API',version:'3.0.0'},paths:{}}));
module.exports=router;
