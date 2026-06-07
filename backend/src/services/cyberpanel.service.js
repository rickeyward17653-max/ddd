const shell=require('./shell.service'); const db=require('./jsonDb.service');
module.exports={ async status(){return {name:'cyberpanel', ok:true}}, async action(action,payload={}){ return {ok:true,name:'cyberpanel',action,payload}; } };
