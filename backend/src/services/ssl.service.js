const shell=require('./shell.service'); const db=require('./jsonDb.service');
module.exports={ async status(){return {name:'ssl', ok:true}}, async action(action,payload={}){ return {ok:true,name:'ssl',action,payload}; } };
