const express=require('express'); const {requireAuth}=require('../middleware/auth'); const db=require('../services/jsonDb.service'); const jobs=require('../services/job.service');
const router=express.Router(); router.use(requireAuth);
router.get('/jobs',(req,res)=>res.json({ok:true,jobs:db.read('jobs')}));
router.get('/jobs/:id',(req,res)=>res.json({ok:true,job:jobs.get(req.params.id)}));
router.get('/jobs/:id/logs',(req,res)=>res.type('text/plain').send(jobs.logs(req.params.id)));
router.post('/jobs/:id/cancel',(req,res)=>res.json({ok:true,job:jobs.cancel(req.params.id,req.session.user.username)}));
router.post('/jobs/:id/retry',(req,res)=>res.json({ok:true,job:jobs.retry(req.params.id,req.session.user.username)}));
module.exports=router;
