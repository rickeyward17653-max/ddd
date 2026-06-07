const express=require('express'); const path=require('path'); const helmet=require('helmet'); const compression=require('compression'); const session=require('express-session'); const cookieParser=require('cookie-parser'); const morgan=require('morgan');
const env=require('./config/env'); const sec=require('./config/security'); const db=require('./services/jsonDb.service'); const errorHandler=require('./middleware/errorHandler'); const {PUBLIC_DIR}=require('./config/paths');
const app=express(); db.init();
app.disable('x-powered-by'); app.use(helmet({contentSecurityPolicy:false})); app.use((req,res,next)=>{res.setHeader('X-Robots-Tag',sec.robotsHeader); next();}); app.use(compression()); app.use(express.json({limit:'20mb'})); app.use(express.urlencoded({extended:true,limit:'20mb'})); app.use(cookieParser()); app.use(morgan('combined'));
app.use(session({name:'mpp.sid',secret:env.sessionSecret,resave:false,saveUninitialized:false,cookie:{httpOnly:true,sameSite:'lax',secure:false,maxAge:sec.sessionMaxAgeMs}}));
app.get('/health',(req,res)=>res.json({ok:true,service:'multi-panel-pro',version:'4.0.0',ts:new Date().toISOString()}));
app.get('/robots.txt',(req,res)=>res.type('text/plain').send('User-agent: *\nDisallow: /\n'));
app.get('/',(req,res)=>res.status(404).send('Not Found'));
const routes=['auth','dashboard','health','websites','deploy','deployments','jobs','templates','domains','backups','logs','tools','cyberpanel','settings','databases','env','files','wordpress','team','monitoring','alerts','cron','smtp','performance','apiTokens','webhooks','integrations','security'];
for(const r of routes){ app.use('/api', require('./routes/'+r+'.routes')); }
app.use('/adminpanel', express.static(PUBLIC_DIR,{index:'index.html'}));
app.get('/adminpanel/*',(req,res)=>res.sendFile(path.join(PUBLIC_DIR,'index.html')));
app.use(errorHandler);
module.exports=app;
