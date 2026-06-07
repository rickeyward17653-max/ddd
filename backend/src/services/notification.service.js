const db=require('./jsonDb.service');
function channels(){ return db.read('notifications'); }
function test(payload){ return {ok:true,message:'Notification test queued',payload:{type:payload.type,targetMasked:payload.target?'configured':'missing'}}; }
module.exports={channels,test};
