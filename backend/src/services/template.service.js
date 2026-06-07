const db=require('./jsonDb.service'); const jobs=require('./job.service');
const seed=[
 ['static-landing','Static Landing Page','static'],['react-vite','React/Vite Website','node-build'],['nextjs-saas','Next.js Website','nextjs'],['node-api','Node.js API','node'],['laravel-app','Laravel Website','laravel'],['wordpress-site','WordPress Website','wordpress'],['woocommerce-store','WooCommerce Store','wordpress'],['portfolio-html','HTML/CSS Portfolio','static'],['blog-basic','Blog','static'],['company-profile','Company Profile','static'],['saas-landing','SaaS Landing Page','node-build'],['admin-dashboard','Admin Dashboard','node-build']
];
function ensure(){ if(db.read('templates').length===0){ db.write('templates', seed.map(([id,name,type])=>({id,name,type,category:type,description:`Starter card for ${name}. Before deploy, paste the real GitHub template URL you want to use.`,previewImage:`/adminpanel/template-${id}.png`,repoUrl:'',requiresDatabase:['laravel','wordpress'].includes(type),requiresRedis:false,defaultBranch:'main',defaultBuildCommand:type==='static'?'':'npm run build',defaultStartCommand:type==='node'?'npm start':'',envExample:{NODE_ENV:'production'}}))); } }
function list(){ ensure(); return db.read('templates'); }
function get(id){ return list().find(t=>t.id===id); }
function deploy(id,payload,actor='system'){ const tpl=get(id); if(!tpl) throw new Error('Template not found'); const repoUrl=payload.repoUrl||tpl.repoUrl; return jobs.create('template_deploy',{...payload,templateId:id,repoUrl,runtime:payload.runtime||tpl.type,branch:payload.branch||tpl.defaultBranch},actor); }
module.exports={list,get,deploy};
