const fs=require('fs'),vm=require('vm'),assert=require('assert');
const html=fs.readFileSync(__dirname+'/../index.html','utf8');
const src=html.match(/<script id="engine">([\s\S]*?)<\/script>/)[1];
const ctx={module:{exports:{}}};vm.createContext(ctx);vm.runInContext(src,ctx);
const E=ctx.module.exports;
assert.strictEqual(E.estimateTokens(''),0);
assert.ok(E.estimateTokens('hello world this is a test')>=5);
assert.ok(E.estimateTokens('word '.repeat(100))>E.estimateTokens('word'));
assert.strictEqual(E.cost({inputPrice:1,outputPrice:2},1e6,1e6),3);
const models=[{name:'cheap',inputPrice:0.1,outputPrice:0.2,context:100000,quality:70,latency:1},
{name:'smart',inputPrice:10,outputPrice:20,context:100000,quality:95,latency:5},
{name:'tiny',inputPrice:0,outputPrice:0,context:100,quality:99,latency:0.5}];
let r=E.route(models,{inputTokens:1000,outputTokens:500,requestsPerDay:100,minQuality:60,maxLatency:10,budget:0,strategy:'cheap'});
assert.strictEqual(r[0].name,'cheap');assert.ok(r[0].monthly>0);assert.ok(r[0].savingsVsPriciest>90);
r=E.route(models,{inputTokens:1000,outputTokens:500,requestsPerDay:100,minQuality:90,maxLatency:10,budget:0,strategy:'cheap'});
assert.strictEqual(r.map(m=>m.name).join(','),'smart');
r=E.route(models,{inputTokens:1000,outputTokens:500,requestsPerDay:100,minQuality:60,maxLatency:0.1,budget:0,strategy:'cheap'});
assert.strictEqual(r.length,0);
assert.ok(!/https?:\/\/cdn|src="http/.test(html),'no CDN');
console.log('agent-cost-steroid: all tests passed');
