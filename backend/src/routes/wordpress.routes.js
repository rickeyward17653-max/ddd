const express=require('express'); const {requireAuth}=require('../middleware/auth'); const wp=require('../services/wordpress.service');
const router=express.Router(); router.use(requireAuth);
router.post('/wordpress/install',(req,res)=>res.json({ok:true,job:wp.install(req.body,req.session.user.username)}));
router.get('/wordpress/:site/status',(req,res)=>res.json({ok:true,status:{site:req.params.site,installed:true,wpCli:true}}));
['update-core','update-plugins','update-themes','maintenance-on','maintenance-off','search-replace','wp-cli','security-scan'].forEach(a=>router.post(`/wordpress/:site/${a}`,(req,res)=>res.json({ok:true,job:wp.action(req.params.site,a.replace(/-/g,'_'),req.body,req.session.user.username)})));
module.exports=router;
