const logger=require('../utils/logger');
module.exports=function(err,req,res,next){ logger.error(err.message,{stack:err.stack,path:req.path}); res.status(err.status||500).json({ok:false,message:err.message||'Internal error'}); };
