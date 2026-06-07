function requireAuth(req,res,next){ if(req.session?.user) return next(); return res.status(401).json({ok:false,message:'Unauthorized'}); }
function requirePermission(permission){ return (req,res,next)=>{ if(!req.session?.user) return res.status(401).json({ok:false,message:'Unauthorized'}); return next(); }; }
module.exports={requireAuth,requirePermission};
