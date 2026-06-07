const shell=require('./shell.service'); const db=require('./jsonDb.service');
module.exports={ async status(){return {name:'firewall', ok:true}}, async action(action,payload={}){ return {ok:true,name:'firewall',action,payload}; } };
