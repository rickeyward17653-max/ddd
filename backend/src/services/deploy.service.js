const shell=require('./shell.service'); const db=require('./jsonDb.service');
module.exports={ async status(){return {name:'deploy', ok:true}}, async action(action,payload={}){ return {ok:true,name:'deploy',action,payload}; } };
