class Mutex { constructor(){ this.queue=Promise.resolve(); } run(fn){ const p=this.queue.then(fn,fn); this.queue=p.catch(()=>{}); return p; } }
module.exports = new Mutex();
