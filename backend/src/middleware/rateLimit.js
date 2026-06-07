const buckets=new Map();
module.exports=function rateLimit(max=60, windowMs=60000){ return (req,res,next)=>{ const key=req.ip+req.path; const now=Date.now(); const b=(buckets.get(key)||[]).filter(t=>now-t<windowMs); b.push(now); buckets.set(key,b); if(b.length>max) return res.status(429).json({ok:false,message:'Rate limited'}); next(); }; };
