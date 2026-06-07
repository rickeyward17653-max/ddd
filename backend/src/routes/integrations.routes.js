const express=require('express'); const {requireAuth}=require('../middleware/auth'); const integrations=require('../services/integration.service'); const router=express.Router(); router.use(requireAuth);
router.get('/integrations',(req,res)=>res.json({ok:true,integrations:integrations.list()})); router.post('/integrations/:id',(req,res)=>res.json({ok:true,integration:integrations.save(req.params.id,req.body)})); router.post('/integrations/cyberpanel/install',(req,res)=>res.json({ok:true,job:integrations.cyberpanelInstall(req.session.user.username)}));
module.exports=router;
