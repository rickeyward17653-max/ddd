module.exports = { ok(res, data={}, message='ok'){ res.json({ok:true,message,...data}); }, fail(res, code=400, message='error', details={}){ res.status(code).json({ok:false,message,details}); } };
