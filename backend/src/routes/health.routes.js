const express=require('express'); const {requireAuth}=require('../middleware/auth'); const jobs=require('../services/job.service'); const router=express.Router(); router.use(requireAuth);
router.get('/healthcare',(req,res)=>res.json({ok:true,checks:[{key:'nginx',title:'Nginx',status:'ok',message:'Nginx adapter ready',fixable:true,fixAction:'restart-nginx'},{key:'docker',title:'Docker',status:'warning',message:'Check Docker on VPS',fixable:true,fixAction:'restart-docker'}]}));
router.post('/healthcare/fix/:key',(req,res)=>res.json({ok:true,job:jobs.create('health_fix',{key:req.params.key},req.session.user.username)}));
module.exports=router;
