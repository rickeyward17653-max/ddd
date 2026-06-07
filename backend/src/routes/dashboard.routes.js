const express=require('express'); const os=require('os'); const {requireAuth}=require('../middleware/auth'); const db=require('../services/jsonDb.service'); const jobs=require('../services/job.service'); const monitoring=require('../services/monitoring.service');
const router=express.Router(); router.use(requireAuth);
router.get('/dashboard',(req,res)=>res.json({ok:true,metrics:{cpuLoad:os.loadavg()[0],ramUsage:1-os.freemem()/os.totalmem(),uptime:os.uptime(),sites:db.read('sites').length,jobs:db.read('jobs').filter(j=>j.status==='running').length,latestMetric:monitoring.sample()},healthScore:92}));
router.post('/actions/run-health-scan',(req,res)=>res.json({ok:true,job:jobs.create('security_scan',{},req.session.user.username)}));
router.post('/actions/restart-panel',(req,res)=>res.json({ok:true,job:jobs.create('system_restart_panel',{},req.session.user.username)}));
router.post('/actions/restart-nginx',(req,res)=>res.json({ok:true,job:jobs.create('system_restart_nginx',{},req.session.user.username)}));
router.post('/actions/test-nginx',(req,res)=>res.json({ok:true,job:jobs.create('system_test_nginx',{},req.session.user.username)}));
router.post('/actions/check-firewall',(req,res)=>res.json({ok:true,job:jobs.create('security_check_firewall',{},req.session.user.username)}));
module.exports=router;
