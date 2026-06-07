const express=require('express'); const {requireAuth}=require('../middleware/auth'); const db=require('../services/jsonDb.service'); const jobs=require('../services/job.service');
const router=express.Router(); router.use(requireAuth);
router.get('/domains',(req,res)=>res.json({ok:true,domains:db.read('domains')}));
router.post('/domains',(req,res)=>{ const row={id:db.id('dom'),domain:req.body.domain,site:req.body.site,dnsStatus:'unknown',sslStatus:'none',createdAt:new Date().toISOString()}; db.update('domains',a=>[row,...a]); res.json({ok:true,domain:row}); });
router.delete('/domains/:domain',(req,res)=>{db.update('domains',a=>a.filter(d=>d.domain!==req.params.domain));res.json({ok:true})});
['check-dns','create-proxy','issue-ssl','renew-ssl','force-https','hsts'].forEach(a=>router.post(`/domains/:domain/${a}`,(req,res)=>res.json({ok:true,job:jobs.create('domain_'+a.replace(/-/g,'_'),{domain:req.params.domain},req.session.user.username)})));
module.exports=router;
