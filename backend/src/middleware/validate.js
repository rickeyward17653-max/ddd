module.exports=(fn)=>(req,res,next)=>{try{fn(req);next()}catch(e){res.status(400).json({ok:false,message:e.message})}};
