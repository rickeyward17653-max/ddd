const app=require('./app'); const env=require('./config/env'); const logger=require('./utils/logger');
app.listen(env.port, env.host, ()=>logger.info(`Multi Panel Pro listening on ${env.host}:${env.port}`));
