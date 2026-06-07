const express=require('express'); const {requireAuth}=require('../middleware/auth'); const deployment=require('../services/deployment.service');
const router=express.Router(); router.use(requireAuth);
router.get('/deployments',(req,res)=>res.json({ok:true,deployments:deployment.list(req.query.site)}));
router.post('/deployments/:id/rollback',(req,res)=>res.json({ok:true,job:deployment.rollback(req.body.site,req.params.id,req.session.user.username)}));
module.exports=router;
