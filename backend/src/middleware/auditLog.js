const audit=require('../services/audit.service'); module.exports=(action)=>(req,res,next)=>{audit.add(action,req.session?.user?.username||'anonymous',{path:req.path});next();};
