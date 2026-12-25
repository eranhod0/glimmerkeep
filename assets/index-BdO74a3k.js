(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var d=[`Ember`,`Thorn`,`Stone`,`Spark`,`Tide`,`Lumen`,`Gloom`],ic=[`#ff7a3c`,`#7ed957`,`#d8a668`,`#ffe14d`,`#4cc3ff`,`#fff0b8`,`#b06bff`];function sc(e,t){return e<5&&t<5?(e+1)%5===t?1.6:(t+1)%5===e?.65:1:e>=5&&t>=5?e===t?.65:1.6:1}var rh=[`Common`,`Uncommon`,`Rare`,`Ancient`],i=[`#c9d6cf`,`#6fe0b0`,`#8fb4ff`,`#ffcf5c`],a=[45,100,210,700],o=[92,78,60,40],s=[1,2.7,6.8],c=[0,.7,1.6],l=[6,15],u=[110,420],e=(e,t,n,r,i,a,o,s,c,l)=>({key:e,names:t,el:n,rar:r,atk:i,dmg:a,cd:o,range:s,blurb:l,...c}),f=[e(`candle`,[`Wickling`,`Tallowback`,`Candelarch`],0,0,`lob`,13,1.5,6.5,{radius:2.2,burn:.5},`A snail that grows its shell from candle wax. Lobs molten drips that keep burning.`),e(`deer`,[`Twiglet`,`Bramblehart`,`Eldergrove`],1,0,`bolt`,13,.85,7.5,{slow:.25},`Its antlers bud in spring. Thrown brambles tangle the feet of the Hollow.`),e(`tortoise`,[`Cobblet`,`Cairnback`,`Mesadon`],2,0,`lob`,20,1.9,6.5,{radius:2,stun:.35},`Carries a garden wall on its back and throws the spare stones.`),e(`ram`,[`Fuzzlet`,`Coilram`,`Voltagrand`],3,0,`chain`,10,1.05,6.5,{jumps:3},`Static gathers in its fleece until it leaps from foe to foe.`),e(`otter`,[`Rillet`,`Weirrow`,`Maelstrider`],4,0,`bolt`,11,.7,7,{slow:.3},`A river-runner who spits water with rude accuracy. Soaked foes slow down.`),e(`hare`,[`Glimlet`,`Halohare`,`Dawnbound`],5,0,`bolt`,9,.95,6.5,{auraDmg:.12},`Its halo gives courage: neighbours within reach hit harder.`),e(`cat`,[`Inkit`,`Shadelynx`,`Eclipanther`],6,0,`bolt`,12,.75,6,{crit:.22},`Half cat, half spilled ink. Finds the weak spot more often than is fair.`),e(`lark`,[`Sootwing`,`Ashlark`,`Cinderoc`],0,1,`bolt`,12,.45,8,{burn:.25},`Beats its wings so fast that the feathers catch.`),e(`mushroom`,[`Cappet`,`Toadstole`,`Mycelord`],1,1,`lob`,17,1.7,7,{radius:2.8,poison:.9},`Lobs spore clouds. The poison does the real work.`),e(`mole`,[`Delvin`,`Shovelord`,`Tunnelor`],2,1,`nova`,22,1.8,4.6,{stun:.3},`Thumps the ground and staggers everything near it.`),e(`jelly`,[`Fizzle`,`Staticap`,`Stormbell`],3,1,`chain`,19,1.25,7.5,{jumps:5},`A thundercloud that forgot to be weather.`),e(`axolotl`,[`Axlet`,`Gillimer`,`Lagoonarch`],4,1,`bolt`,13,1,7,{auraSpd:.16,slow:.2},`Hums under its breath. Neighbours within reach attack faster.`),e(`scarab`,[`Goldgrub`,`Gildwing`,`Sunscarab`],5,1,`bolt`,15,.9,6.5,{gold:1},`Polishes coins it finds on the fallen: every kill pays extra.`),e(`moth`,[`Duskmote`,`Velmoth`,`Nocturne`],6,1,`lob`,13,1.3,7.5,{radius:2.4,vuln:.25},`Its dust marks the Hollow, who then take more damage from everyone.`),e(`kiln`,[`Kilnub`,`Kilnard`,`Kilnossus`],0,2,`lob`,62,2.3,7.5,{radius:2.6,burn:.6},`A walking pottery oven with a very short temper.`),e(`wyrm`,[`Tendrail`,`Briarcoil`,`Thornwyrm`],1,2,`lance`,27,1.3,8.5,{poison:.5},`A climbing vine that learned to strike. Thorns pass clean through a crowd.`),e(`crab`,[`Crystick`,`Facetclaw`,`Prismantle`],2,2,`lance`,46,1.9,11,{crit:.25},`Focuses sunlight through its crystals across the entire island.`),e(`beetle`,[`Blinkbug`,`Lanternaut`,`Arcbeetle`],3,2,`bolt`,13,.26,7,{crit:.1},`Blinks. Zaps. Blinks. Zaps. Never tires of it.`),e(`whale`,[`Dripple`,`Nimbaleen`,`Cumulorca`],4,2,`lob`,36,1.7,9,{radius:3.4,slow:.45},`A small whale that swims in rainclouds and brings the rain along.`),e(`owl`,[`Murkin`,`Gravowl`,`Obsidiowl`],6,2,`beam`,11,.25,7.5,{vuln:.12},`Its stare grows heavier the longer it lasts.`),e(`fox`,[`Wispup`,`Lumivix`,`Auroravix`],5,2,`beam`,12,.25,8.5,{},`A foxfire spirit whose light burns brighter while it holds on a target.`),e(`a0`,[`Vulkarn`],0,3,`lob`,210,1.5,10,{radius:4,burn:.8},`The first campfire, still awake.`),e(`a1`,[`Oldroot`],1,3,`nova`,120,1.1,8,{slow:.5,poison:.8},`The forest it came from is gone. It remembers each tree.`),e(`a2`,[`Monolythe`],2,3,`nova`,250,2.2,8,{stun:.9},`A standing stone that stood up.`),e(`a3`,[`Tempestrix`],3,3,`chain`,125,.8,10,{jumps:10},`Where it perches, storms come to roost.`),e(`a4`,[`Abyssalune`],4,3,`lob`,190,1.3,11,{radius:4.5,slow:.6},`Carries the tide of a drowned moon.`),e(`a5`,[`Heliarch`],5,3,`beam`,62,.25,11,{auraDmg:.3},`Morning, in the shape of an animal.`),e(`a6`,[`Nullmother`],6,3,`lance`,230,1.2,12,{vuln:.35,crit:.2},`The quiet between two stars.`)],p=[0,1,2,3,4],m=[0,1,2,3].map(e=>f.map((e,t)=>[e,t]).filter(([t])=>t.rar===e).map(([,e])=>e)),h=[{key:`hollowling`,name:`Hollowling`,hp:1,spd:2.5,bounty:1,leak:1,armor:0,size:1,note:`An empty shell with a hungry light inside.`},{key:`skitter`,name:`Skitter`,hp:.55,spd:4.3,bounty:.7,leak:1,armor:0,size:.8,note:`Very fast, very fragile.`},{key:`husk`,name:`Husk Brute`,hp:3.2,spd:1.65,bounty:2.4,leak:2,armor:.5,size:1.5,note:`Armoured: many small hits glance off.`},{key:`wraith`,name:`Wraith`,hp:1.1,spd:2.9,bounty:1.2,leak:1,armor:0,size:1.1,note:`Cannot be slowed, stunned or tangled.`},{key:`mender`,name:`Mender`,hp:1.5,spd:2.2,bounty:1.8,leak:1,armor:0,size:1.1,note:`Heals the Hollow around it.`},{key:`brood`,name:`Broodpod`,hp:1.9,spd:2,bounty:1.4,leak:2,armor:0,size:1.3,note:`Bursts into Skitters when destroyed.`},{key:`warden`,name:`Hollow Warden`,hp:24,spd:1.35,bounty:22,leak:10,armor:.3,size:2.7,note:`A boss. It shrugs off most stuns.`}],g=[{name:`Skitter pack`,k:1,n:6,cost:40,income:4},{name:`Husk pair`,k:2,n:2,cost:110,income:10},{name:`Wraith company`,k:3,n:8,cost:240,income:21}],_=[{name:`The Knot`,desc:`The road crosses itself. The middle is prime ground.`,way:[[-7,-3],[3,-3],[3,3],[-4,3],[-4,-5],[6,-5],[6,5]]},{name:`Serpent Steps`,desc:`Long switchbacks for long-range keepers.`,way:[[7,-5],[-6,-5],[-6,-2],[5,-2],[5,1],[-6,1],[-6,4],[0,4],[0,5]]},{name:`The Hook`,desc:`Short and mean. For keepers who miss the old days.`,way:[[-7,0],[-2,0],[-2,-4],[5,-4],[5,3],[0,3],[0,5]]}],v=(e,t)=>(t+5)*15+(e+7),y=_.map(e=>{let t=e.way.map(([e,t])=>[e*2,t*2]),n=new Set,r=0;for(let t=1;t<e.way.length;t++){let[i,a]=e.way[t-1],[o,s]=e.way[t],c=Math.sign(o-i),l=Math.sign(s-a),u=i,d=a;for(n.add(v(u,d));u!==o||d!==s;)u+=c,d+=l,n.add(v(u,d)),r+=2}return{way:t,len:r,blocked:n}});function b(e,t){let n=y[e].way;t<0&&(t=0);for(let e=1;e<n.length;e++){let r=n[e][0]-n[e-1][0],i=n[e][1]-n[e-1][1],a=Math.abs(r)+Math.abs(i);if(t<=a)return[n[e-1][0]+r*t/a,n[e-1][1]+i*t/a];t-=a}return n[n.length-1]}var x=[{name:`Gentle`,hp:.7},{name:`Steady`,hp:1},{name:`Grim`,hp:1.4}],S=[`#ffb347`,`#5ad1ff`,`#ff6f91`,`#8ce36b`,`#c79bff`,`#fff06b`],C=30;function w(e){e.rng=e.rng+0x6d2b79f5|0;let t=Math.imul(e.rng^e.rng>>>15,1|e.rng);return(((t=t+Math.imul(t^t>>>7,61|t)^t)^t>>>14)>>>0)/4294967296}var T=(e,t)=>Math.floor(w(e)*t);function E(e,t){let n=function(e,t){let n=Math.imul(e^0x9e3779b9,0x85ebca6b)^Math.imul(t+0x7f4a7c15,0xc2b2ae35);return((n=Math.imul(n^n>>>15,668265263))^n>>>13)>>>0}(e,t),r=n%7,i=(n>>>8)%7,a=(n>>>16)%100,o=9+Math.min(16,Math.floor(t*.45));return t%10==0?[{k:0,el:i,n:8,gap:.7},{k:6,el:r,n:1+Math.floor(t/30),gap:6}]:t<=2?[{k:0,el:r,n:8+t,gap:1}]:t%5==0?[{k:2,el:r,n:3+Math.floor(t/6),gap:1.8},{k:4,el:i,n:2+Math.floor(t/15),gap:1.5}]:a<22?[{k:1,el:r,n:o+7,gap:.42}]:a<40&&t>5?[{k:3,el:r,n:o,gap:.8}]:a<55&&t>6?[{k:5,el:r,n:Math.ceil(o*.55),gap:1.3}]:a<75&&t>3?[{k:2,el:r,n:Math.ceil(o*.3),gap:1.7},{k:0,el:i,n:Math.ceil(o*.6),gap:.7}]:a<88&&t>7?[{k:0,el:r,n:o,gap:.6},{k:4,el:i,n:2,gap:1.6}]:[{k:0,el:r,n:o,gap:.75}]}function D(e){let t=34;for(let n=1;n<e;n++)t*=n<10?1.2:n<25?1.148:n<40?1.115:1.14;return t}var O=(e,t)=>Math.max(1,Math.round(h[e].bounty*(4+t*.42)));function k(e,t,n,r,i,a=0,o=-1){let s=Math.round(D(i)*h[n].hp*x[e.cfg.diff].hp),c={id:e.nid++,k:n,el:r,hp:s,mhp:s,d:a,pd:a,sl:0,slf:0,bu:0,bud:0,po:0,pod:0,sn:0,vu:0,vuf:0,b:o>=0?Math.ceil(O(n,i)/2):O(n,i),w:i,src:o};return t.en.push(c),c}function A(e){for(;;){let t=w(e)*2-1,n=w(e)*2-1,r=t*t+n*n;if(r<.85&&r>.12)return[t*21,n*21]}}function j(e,t){let n=e.wave,r=e.p.filter(e=>e.alive).length;e.wild=e.wild.filter(e=>e.by||--e.life>0);let i=4+r*3;for(;e.wild.length<i;){let r=w(e)*100,i=n>=12?Math.min(7,1+(n-12)*.3):0,a=n>=4?Math.min(34,5+n*1.1):0,o=n>=1?32:12,s=r<i?3:r<i+a?2:+(r<i+a+o),[c,l]=A(e),[u,d]=A(e),f=m[s];e.wild.push({id:e.nid++,sp:f[T(e,f.length)],x:c,z:l,px:c,pz:l,tx:u,tz:d,wait:T(e,80),wary:0,by:0,life:2+T(e,2)}),s===3&&t.push({e:`ancient`,p:-1})}let[a,o]=A(e);e.star={x:a,z:o,f:T(e,100)},t.push({e:`star`,p:-1})}var M=(e,t)=>({id:e.nid++,sp:t,st:0,lv:1,xp:0,dealt:0,kills:0}),N=e=>e.bench.some(e=>f[e.sp].rar===3)||e.tw.some(e=>f[e.sp].rar===3),ee=(e,t)=>Math.min(100,o[f[t].rar]+e.luck*12);function te(e,t,n,r){let i=e.p[t],o=f[n.sp].rar,s=a[o];i.k.g=0,i.k.ch=0,i.k.tx=i.k.x,i.k.tz=i.k.z,n.by=0,i.gold<s||i.bench.length>=8||o===3&&N(i)?r.push({e:`deny`,p:t,m:`The bond fades`}):w(e)*100<ee(i,n.sp)?(i.gold-=s,i.luck=0,i.caught++,i.bench.push(M(e,n.sp)),e.wild.splice(e.wild.indexOf(n),1),r.push({e:`bonded`,p:t,sp:n.sp,x:n.x,z:n.z})):(i.luck++,n.wary++,r.push({e:`fled`,p:t,sp:n.sp,x:n.x,z:n.z,gone:+(n.wary>1)}),n.wary>1?e.wild.splice(e.wild.indexOf(n),1):(n.wait=0,[n.tx,n.tz]=A(e)))}var ne=e=>6+e*4+e*e*.45,re=e=>Math.round((14+e.lv*7+e.lv*e.lv*.6)*(1+f[e.sp].rar*.25)),ie=e=>Math.round((u[e.st]||0)*(1+f[e.sp].rar*.5)),ae=e=>e.st+1<f[e.sp].names.length&&e.lv>=l[e.st],oe=e=>{let t=a[f[e.sp].rar]*.6+e.lv*6;for(let n=0;n<e.st;n++)t+=ie({st:n,sp:e.sp})*.6;return Math.round(t)},se=e=>f[e.sp].range+c[e.st],P=e=>f[e.sp].dmg*s[e.st]*(1+(e.lv-1)*.08),F=e=>[(e%15-7)*2,(Math.floor(e/15)-5)*2],ce=e=>1+e*.45;function le(e,t,n,r,i,a,o,s=!1){if(n.hp<=0)return;let c=h[n.k],l=i*sc(a,n.el);n.vu>0&&(l*=1+n.vuf),c.armor&&!s&&(l=Math.max(l*.35,l-D(n.w)*c.armor*.22));let u=Math.min(l,n.hp);if(n.hp-=l,r&&(r.dealt+=u,function(e,t,n,r,i){for(n.xp+=r;n.lv<40&&n.xp>=ne(n.lv);)n.xp-=ne(n.lv),n.lv++,i.push({e:`level`,p:t,id:n.id,c:n.c})}(e.p[t],t,r,u/n.mhp*(5+n.w*.9)*Math.sqrt(c.hp),o)),n.hp<=0){let i=e.p[t],a=n.b;if(r){r.kills++;let e=f[r.sp];e.gold&&(a+=Math.ceil(n.b*.35*e.gold*ce(r.st)))}i.gold+=a,i.kills++;let[s,c]=b(e.cfg.map,n.d);if(o.push({e:`kill`,p:t,x:s,z:c,k:n.k,el:n.el,g:a}),n.k===5)for(let r=0;r<3;r++)k(e,i,1,n.el,n.w,Math.max(0,n.d-r*.8),t)}}function ue(e,t,n){let r=f[t.sp],i=ce(t.st),a=e.k===6;if(e.k!==3){if(r.slow){let t=Math.min(.65,r.slow*i)*(a?.5:1);(e.sl<=0||t>=e.slf)&&(e.slf=t,e.sl=40)}r.stun&&!(a&&e.sn<0)&&e.sn<=0&&e.sn>-100&&(e.sn=Math.round(r.stun*i*20*(a?.4:1)))}if(r.burn){let t=n*r.burn/3;(e.bu<=0||t>e.bud)&&(e.bud=t),e.bu=60}if(r.poison){let t=n*r.poison/5;(e.po<=0||t>e.pod)&&(e.pod=t),e.po=100}if(r.vuln){let t=r.vuln*i;(e.vu<=0||t>e.vuf)&&(e.vuf=t),e.vu=60}}function de(e,t,n){let r=e.p[t],i=e.cfg.map,a=y[i].len;if(r.sp.length){let t=r.sp.filter(t=>t.t<=e.tick);if(t.length){r.sp=r.sp.filter(t=>t.t>e.tick);for(let n of t)k(e,r,n.k,n.el,n.w)}}for(let i of r.en){i.pd=i.d;let a=h[i.k];if(i.bu>0&&(i.bu--,i.bu%5==0&&le(e,t,i,void 0,i.bud/4,0,n,!0)),i.po>0&&(i.po--,i.po%5==0&&le(e,t,i,void 0,i.pod/4,1,n,!0)),i.vu>0&&i.vu--,i.k===4&&(e.tick+i.id)%20==0)for(let e of r.en)e.hp>0&&Math.abs(e.d-i.d)<6&&(e.hp=Math.min(e.mhp,e.hp+i.mhp*.045));if(i.sn>0){--i.sn===0&&(i.sn=-100-(i.k===6?60:24));continue}i.sn<0&&(i.sn++,i.sn>=-100&&(i.sn=0));let o=a.spd*(1+Math.min(.35,i.w*.007));i.sl>0&&(i.sl--,o*=1-i.slf),i.d+=o/20}if(function(e,t,n){let r=e.p[t],i=e.cfg.map;if((e.tick+t)%10==0)for(let e of r.tw){let[t,n]=F(e.c),i=0,a=0;for(let o of r.tw){let r=f[o.sp];if(o===e||!r.auraDmg&&!r.auraSpd)continue;let[s,c]=F(o.c),l=4.6+o.st;(s-t)*(s-t)+(c-n)*(c-n)<=l*l&&(i+=(r.auraDmg||0)*ce(o.st),a+=(r.auraSpd||0)*ce(o.st))}e.bd=Math.min(1,i),e.bs=Math.min(.8,a)}if(!r.en.length)return;let a=r.en.map(e=>b(i,e.d));for(let i of r.tw){if(i.ko>0){i.ko--;continue}if(i.cd>0&&(i.cd-=1+i.bs,i.cd>0))continue;let o=f[i.sp],[s,c]=F(i.c),l=se(i),u=l*l,d=-1,p=0;for(let e=0;e<a.length;e++){let t=r.en[e];if(t.hp<=0)continue;let n=a[e][0]-s,l=a[e][1]-c,f=n*n+l*l;if(f>u)continue;if(o.atk===`beam`&&t.id===i.tg){d=e;break}let m=i.mode===0?t.d:i.mode===1?t.hp:i.mode===2?-f:sc(o.el,t.el)*1e3+t.d;(d<0||m>p)&&(d=e,p=m)}if(d<0){i.ramp=0,i.tg=0;continue}let m=r.en[d],[h,g]=a[d];i.cd+=o.cd*20;let _=P(i)*(1+i.bd),v=0;o.crit&&w(e)<o.crit&&(_*=2.5,v=1);let y=e=>n.push({e:`fire`,p:t,id:i.id,k:o.atk,el:o.el,c:i.c,tg:m.id,x:h,z:g,crit:v,st:i.st,...e});if(o.atk===`bolt`||o.atk===`lob`){let t=h-s,n=g-c,a=o.atk===`lob`?12:2+Math.round(Math.sqrt(t*t+n*n)/26*20);r.sh.push({t:e.tick+a,id:m.id,tw:i.id,x:h,z:g,dmg:_}),y({dl:a})}else if(o.atk===`chain`){let s=[d],c=h,l=g,u=_;le(e,t,m,i,u,o.el,n),ue(m,i,u);let f=o.jumps+i.st*2,p=a.length;for(let d=1;d<f;d++){let d=-1,f=20;for(let e=0;e<p;e++){if(r.en[e].hp<=0||s.includes(e))continue;let t=a[e][0]-c,n=a[e][1]-l,i=t*t+n*n;i<f&&(f=i,d=e)}if(d<0)break;u*=.82,s.push(d),c=a[d][0],l=a[d][1],le(e,t,r.en[d],i,u,o.el,n),ue(r.en[d],i,u)}y({path:s.map(e=>a[e][0].toFixed(1)+`,`+a[e][1].toFixed(1)).join(`;`)})}else if(o.atk===`nova`){y({r:l});for(let l=0;l<a.length;l++){let d=a[l][0]-s,f=a[l][1]-c;d*d+f*f<=u&&r.en[l].hp>0&&(le(e,t,r.en[l],i,_,o.el,n),ue(r.en[l],i,_))}}else if(o.atk===`lance`){let u=h-s,d=g-c,f=Math.sqrt(u*u+d*d)||1;u/=f,d/=f,y({r:l,x:s+u*l,z:c+d*l});for(let f=0;f<a.length;f++){let p=a[f][0]-s,m=a[f][1]-c,h=p*u+m*d,g=p*d-m*u;h>0&&h<=l&&g*g<1&&r.en[f].hp>0&&(le(e,t,r.en[f],i,_,o.el,n),ue(r.en[f],i,_))}}else{i.tg===m.id?i.ramp=Math.min(12,i.ramp+1):(i.tg=m.id,i.ramp=0);let r=_*(1+i.ramp/6);le(e,t,m,i,r,o.el,n),ue(m,i,r),y({ramp:i.ramp})}}}(e,t,n),r.sh.length){let a=r.sh.filter(t=>t.t<=e.tick);if(a.length){r.sh=r.sh.filter(t=>t.t>e.tick);for(let o of a){let a=r.tw.find(e=>e.id===o.tw);if(!a)continue;let s=f[a.sp],c=r.en.find(e=>e.id===o.id);if(s.atk===`bolt`)c&&c.hp>0&&(le(e,t,c,a,o.dmg,s.el,n),ue(c,a,o.dmg));else{let[l,u]=c&&c.hp>0?b(i,c.d):[o.x,o.z],d=s.radius+a.st*.4;n.push({e:`boom`,p:t,x:l,z:u,el:s.el,r:d});for(let c of r.en.slice()){let[r,f]=b(i,c.d);c.hp>0&&(r-l)*(r-l)+(f-u)*(f-u)<=d*d&&(le(e,t,c,a,o.dmg,s.el,n),ue(c,a,o.dmg))}}}}}for(let i of r.en)if(i.hp>0&&i.d>=a){let a=h[i.k].leak;i.hp=0,r.leaks+=a,n.push({e:`leak`,p:t,n:a}),e.cfg.mode===0?e.lives=Math.max(0,e.lives-a):r.lives=Math.max(0,r.lives-a)}r.en.some(e=>e.hp<=0)&&(r.en=r.en.filter(e=>e.hp>0))}var I=e=>typeof e==`number`&&Number.isFinite(e)?Math.trunc(e):-1,fe=e=>typeof e==`number`&&Number.isFinite(e)?e:0;function pe(e,t,n){return n>=0&&n<165&&!y[e.cfg.map].blocked.has(n)&&!t.tw.some(e=>e.c===n)}function me(e,t,n){let r=I(t.p),i=e.p[r];if(!i)return;if(t.a===`here`){i.here=+!!I(t.v);return}if(t.a===`endless`&&e.over===1){e.over=0,e.endless=1,j(e,n);return}if(!i.alive||e.over)return;let o=e=>n.push({e:`deny`,p:r,m:e}),s=I(t.id),c=()=>i.tw.find(e=>e.id===s)||i.bench.find(e=>e.id===s);switch(t.a){case`starter`:{let a=I(t.sp);if(i.picked||!p.includes(a))return;i.picked=1,i.bench.push(M(e,a)),n.push({e:`got`,p:r,sp:a});break}case`place`:{let a=i.bench.findIndex(e=>e.id===s),c=I(t.c);if(a<0)return;if(!pe(e,i,c))return o(`That spot is taken`);let l=i.bench.splice(a,1)[0];i.tw.push({...l,c,cd:0,tg:0,mode:0,ramp:0,bd:0,bs:0,ko:10}),n.push({e:`placed`,p:r,c,id:s});break}case`move`:{let a=i.tw.find(e=>e.id===s),c=I(t.c);if(!a)return;if(!pe(e,i,c))return o(`That spot is taken`);a.c=c,a.ko=40,n.push({e:`placed`,p:r,c,id:s});break}case`recall`:{let e=i.tw.findIndex(e=>e.id===s);if(e<0)return;if(i.bench.length>=8)return o(`Your satchel is full`);let t=i.tw.splice(e,1)[0];i.bench.push({id:t.id,sp:t.sp,st:t.st,lv:t.lv,xp:t.xp,dealt:t.dealt,kills:t.kills});break}case`feed`:{let e=c();if(!e||e.lv>=40)return;let t=re(e);if(i.gold<t)return o(`Not enough gold`);i.gold-=t,e.lv++,n.push({e:`level`,p:r,id:e.id,c:`c`in e?e.c:-1});break}case`ascend`:{let e=c();if(!e||!ae(e))return;let t=ie(e);if(i.gold<t)return o(`Not enough gold`);i.gold-=t,e.st++,n.push({e:`ascend`,p:r,id:e.id,c:`c`in e?e.c:-1,sp:e.sp,st:e.st});break}case`release`:{let e=c();if(!e)return;let t=oe(e);i.gold+=t,i.tw=i.tw.filter(t=>t!==e),i.bench=i.bench.filter(t=>t!==e),n.push({e:`released`,p:r,n:t});break}case`mode`:{let e=i.tw.find(e=>e.id===s),n=I(t.m);e&&n>=0&&n<4&&(e.mode=n,e.tg=0);break}case`walk`:{let n=fe(t.x),a=fe(t.z),o=Math.sqrt(n*n+a*a);if(o>21&&(n*=21/o,a*=21/o),i.k.g){let t=e.wild.find(e=>e.id===i.k.g);t&&t.by===r+1&&(t.by=0)}i.k.g=0,i.k.ch=0,i.k.tx=n,i.k.tz=a;break}case`bond`:{let t=e.wild.find(e=>e.id===s);if(!t||i.k.g===s)return;let n=f[t.sp].rar;if(t.by)return o(`Another keeper is bonding with it`);if(i.gold<a[n])return o(`Not enough gold`);if(i.bench.length>=8)return o(`Your satchel is full`);if(n===3&&N(i))return o(`You may only befriend one Ancient`);if(i.k.g){let t=e.wild.find(e=>e.id===i.k.g);t&&t.by===r+1&&(t.by=0)}i.k.g=s,i.k.ch=0;break}case`fuse`:{let a=i.bench.find(e=>e.id===s),c=i.bench.find(e=>e.id===I(t.b));if(!a||!c||a===c)return;let l=f[a.sp].rar;if(l!==f[c.sp].rar||l>1)return o(`The shrine takes two of the same rarity`);i.bench=i.bench.filter(e=>e!==a&&e!==c);let u=m[l+1],d=M(e,u[T(e,u.length)]);d.lv=Math.max(a.lv,c.lv),i.bench.push(d),n.push({e:`fused`,p:r,sp:d.sp});break}case`gift`:{let a=i.bench.findIndex(e=>e.id===s),c=e.p[I(t.to)];if(a<0||!c||c===i||!c.alive)return;if(c.bench.length>=8)return o(`Their satchel is full`);if(f[i.bench[a].sp].rar===3&&N(c))return o(`They already have an Ancient`);let l=i.bench.splice(a,1)[0];c.bench.push(l),n.push({e:`gift`,p:r,to:I(t.to),sp:l.sp,st:l.st});break}case`raid`:{let a=g[I(t.k)];if(!a||e.cfg.mode!==1||e.wave<1)return;if(i.gold<a.cost)return o(`Not enough gold`);let s=r;do s=(s+1)%e.p.length;while(s!==r&&!e.p[s].alive);if(s===r)return;i.gold-=a.cost,i.inc+=a.income;for(let t=0;t<a.n;t++)e.p[s].sp.push({t:e.tick+20+t*9,k:a.k,el:(e.nid+e.tick)%7,w:e.wave});n.push({e:`raid`,p:r,to:s,k:I(t.k)});break}case`ready`:e.phase===0&&(i.ready=1)}}function he(e){let t=JSON.stringify(e),n=0x811c9dc5;for(let e=0;e<t.length;e++)n=Math.imul(n^t.charCodeAt(e),16777619);return n>>>0}var ge=new TextEncoder,_e=new TextDecoder,ve=`Trystero`,ye=`trystero`,L=(e,t)=>`${ye}:${e}:v${t}`,be=Symbol.for(`${ye}.socketInitialFailure`),R=Symbol.for(`${ye}.slot`),z=e=>Error(`${ve}: ${e}`),B=e=>{throw z(e)},V=JSON.stringify,H=e=>{try{return JSON.parse(e)}catch{throw z(`failed to parse JSON (${e.length} bytes)`)}},xe=e=>ge.encode(e),U=e=>{let t=0;for(let n=0;n<e.length;n++){let r=e.charCodeAt(n);r<128?t+=1:r<2048?t+=2:r>=55296&&r<=56319&&n+1<e.length&&(e.charCodeAt(n+1)&64512)==56320?(t+=4,n++):t+=3}return t},W=e=>_e.decode(e),Se={alphabet:`base64url`,omitPadding:!0},Ce={alphabet:`base64url`},we=Uint8Array.prototype.toBase64,Te=Uint8Array.fromBase64,Ee=typeof we==`function`?e=>we.call(e,Se):e=>{let t=``;for(let n=0;n<e.byteLength;n++)t+=String.fromCharCode(e[n]);return btoa(t).replace(/\+/g,`-`).replace(/\//g,`_`).replace(/=+$/g,``)},et=typeof Te==`function`?e=>Te(e,Ce):e=>{let t=e.replace(/-/g,`+`).replace(/_/g,`/`),n=atob(t+`=`.repeat((4-t.length%4)%4)),r=new Uint8Array(n.length);for(let e=0;e<n.length;e++)r[e]=n.charCodeAt(e);return r},tt=`0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz`,nt=/^[A-Za-z0-9_-]+$/,rt=e=>{let t=0n;for(let n of e)t=t<<8n|BigInt(n);return t},it=(e,t)=>{if(e.byteLength!==t.byteLength)return!1;for(let n=0;n<e.byteLength;n++)if(e[n]!==t[n])return!1;return!0},at=e=>{let t=xe(e),n=0x811c9dc5;for(let e=0;e<t.byteLength;e++)n=Math.imul(n^t[e],16777619);return n^=n>>>16,n=Math.imul(n,0x85ebca6b),n^=n>>>13,((n=Math.imul(n,0xc2b2ae35))^n>>>16)>>>0},ot=(e=4096)=>{let t=new Map;return{get size(){return t.size},get:e=>{if(!t.has(e))return;let n=t.get(e);return t.delete(e),t.set(e,n),n},has:e=>t.has(e),set:(n,r)=>{if(t.has(n))t.delete(n);else if(t.size>=e){let e=t.keys().next().value;e!==void 0&&t.delete(e)}t.set(n,r)},delete:e=>t.delete(e),clear:()=>t.clear(),keys:()=>[...t.keys()],entries:()=>[...t.entries()]}},st=()=>{},ct=(e,t)=>console.error(`${ve} ${e} error:`,t),lt=(e,t)=>{let n=new Set,r=0,i=(t,n)=>{try{let r=t(...n);r&&typeof r.then==`function`&&Promise.resolve(r).catch(t=>ct(e,t))}catch(t){ct(e,t)}};return[(a,o,s)=>{if(typeof a!=`function`)throw z(`${e.endsWith(`handler`)?e:`${e} handler`} must be a function`);let c=o?.signal;if(c?.aborted)return st;let l=!!o?.once,u=c?new AbortController:null,d,f=()=>{switch(d.phase){case`closed`:return;case`replaying`:{let e=d.abortCleanup;d={phase:`closed`},e?.abort();return}case`live`:{let{entry:e,abortCleanup:r}=d;d={phase:`closed`},r?.abort(),n.delete(e)&&n.size===0&&t?.(!1);return}default:B(d)}},p=[(...e)=>{d.phase===`live`&&(l&&f(),i(a,e))},f],m=()=>{switch(d.phase){case`replaying`:{if(d.epoch!==r){f();return}let e=n.size===0;d={phase:`live`,entry:p,abortCleanup:d.abortCleanup},n.add(p),e&&t?.(!0);return}case`live`:case`closed`:return;default:B(d)}};if(d={phase:`replaying`,epoch:r,abortCleanup:u},u&&c&&c.addEventListener(`abort`,f,{once:!0,signal:u.signal}),o?.replay&&s){let e=()=>d;for(let t of s()){let n=e();if(n.phase!==`replaying`||n.epoch!==r){f();break}l&&f(),i(a,t)}}return m(),f},(...e)=>{for(let t of Array.from(n))t[0](...e)},()=>{r++;for(let e of Array.from(n))e[1]()},()=>n.size>0]},ut=(e,t)=>{let n=null;return[(r,i)=>{if(typeof r!=`function`)throw z(`${e} handler must be a function`);let a=i?.signal;if(a?.aborted)return st;if(n)throw z(`${e} handler already registered; unsubscribe first`);let o=!!i?.once,s=a?new AbortController:null,c=!0,l=()=>{c&&(c=!1,s?.abort(),n?.[1]===l&&(n=null,t?.(null)))},u=((...e)=>{if(c)return o&&l(),r(...e)});return n=[u,l],s&&a&&a.addEventListener(`abort`,l,{once:!0,signal:s.signal}),t?.(u),l},()=>n?.[0]??null,()=>n?.[1]()]},dt=(e,t)=>{for(let n of t){let t=e[n];Object.defineProperty(e,n,{get:()=>t,set:()=>{throw TypeError(`${ve}: ${n} is a method; call ${n}(handler), which returns an unsubscribe function`)},enumerable:!0,configurable:!0})}return e},ft=`__${ye}Auth`,pt=(e,t)=>e<t?-1:+(e>t),mt=e=>console.warn(`${ve}: ${e}`),ht=(e,t)=>console.error(`${ve} ${e} error:`,t),gt=e=>ht(`action handler`,e),_t=`peer disconnected`,vt=z(_t),yt=`peer banned`,bt=z(yt),xt=z(`peer left room`),St=z(`room left`),Ct=`room full`,wt=z(Ct),Tt=`operation aborted`,Et=`insufficient authority`,en=z(`invalid ECDSA P-256 public key`),tn=e=>z(`${e} must be a positive safe integer`),nn=e=>z(`${e} requires roles() in joinRoom config`),rn=nn(`self-certifying room ID`),an=e=>z(`action type "${e}" cannot be redefined`),on=e=>`invalid action ${e}`,sn=e=>`no active peer with id ${e}`,cn=e=>z(`${e} is required`),{floor:ln}=Math,un=(e,t)=>Array(e).fill(void 0).map(t),dn=248,fn=e=>{if(e<=0)return``;let t=new Uint8Array(Math.ceil(e*1.15)+4),n=``;for(;n.length<e;){crypto.getRandomValues(t);for(let r=0;r<t.byteLength&&n.length<e;r++){let e=t[r];e<dn&&(n+=tt[e%62])}}return n},pn=Promise.all.bind(Promise),mn=typeof window<`u`,hn=Object.entries,gn=Object.fromEntries,_n=Object.keys,vn=Object.values,G=()=>{},yn=`candidate`,bn=e=>(e!=null&&clearTimeout(e),null),xn=e=>{e?.unref?.()},Sn=(e,t)=>e instanceof Error&&e.message?e.message:typeof e==`string`&&e?e:V(e??t),Cn=(e,t)=>e instanceof Error?e:z(Sn(e,t)),wn=(...e)=>V(e),Tn=(e,t)=>{let n=[...e],r=(Math.trunc(t)||1)>>>0,i=()=>{r=r+0x6d2b79f5>>>0;let e=Math.imul(r^r>>>15,1|r);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296},a=n.length;for(;a;){let e=ln(i()*a--),t=n[a];n[a]=n[e],n[e]=t}return n},En=(e,t=2**53-1)=>at(e)%t,er=new WeakSet,tr=e=>(e=>(er.add(e),e))(z(e)),nr=RegExp(`^[0-9A-Za-z]{22}$`),rr=RegExp(`^(.+)~([0-9A-Za-z]{22})$`),ir=e=>{let t=rr.exec(e);return t?.[1]&&t[2]?[t[1],t[2]]:[e,null]},ar=e=>{if(typeof Blob<`u`&&e instanceof Blob)return[2,e];if(e instanceof ArrayBuffer||ArrayBuffer.isView(e))return[2,e instanceof ArrayBuffer?new Uint8Array(e):new Uint8Array(e.buffer,e.byteOffset,e.byteLength)];let t=typeof e==`string`;return[+!t,xe(t?e:V(e))]},or=(e,t)=>e.some(({urls:e})=>[e].flat().some(e=>t.test(e))),sr=e=>!(!e||typeof e!=`object`||Array.isArray(e)),cr=e=>typeof e==`string`&&e.length>0,lr=e=>typeof e==`number`&&Number.isSafeInteger(e)&&e>0,ur=e=>typeof e==`string`&&e.length>=64&&e.length<=128,dr=e=>sr(e)&&e.v===1&&cr(e.certId)&&cr(e.issuerPubKey)&&cr(e.subUserId)&&cr(e.appId)&&cr(e.roomId)&&Array.isArray(e.roles)&&e.roles.length>0&&e.roles.every(cr)&&lr(e.seq)&&lr(e.iat)&&ur(e.sig),fr=(e,t,n=3e4)=>{let r=ot(e);return[e=>{let i=Date.now(),a=r.get(e);return(!a||i-a[1]>n)&&(a=[0,i],r.set(e,a)),++a[0]>=t},e=>{r.delete(e)},e=>{let i=r.get(e);return!!(i&&Date.now()-i[1]<=n&&i[0]>=t)}]},pr=2,mr=1500,hr=15e3,gr=32,_r=1e4,vr=e=>e===void 0||typeof e==`string`&&e.length<=512,yr=(e,t)=>{let n=(0x811c9dc5^t)>>>0;for(let t=0;t<e.length;t++)n^=e.charCodeAt(t),n=Math.imul(n,16777619)>>>0;return n},br=e=>e.phase===`in-flight`||e.phase===`completed`,xr=({fanout:e=pr,pullTimeoutMs:t=mr,periodicIntervalMs:n=hr,maxPages:r=gr,canSync:i=()=>!0,getDirectPeers:a,isPeerSendable:o,sendPull:s})=>{let c=crypto.getRandomValues(new Uint32Array(1))[0],l=new Map,u=`active`,d=0,f=()=>{let e=0;for(let t of l.values())t.phase===`completed`&&e++;return e},p=()=>{let e=0;for(let t of l.values())br(t)&&e++;return e},m=()=>{for(let e of l.values())if(e.phase===`in-flight`)return!0;return!1},h=e=>{let t=l.get(e);if(t)switch(t.phase){case`in-flight`:bn(t.timer),l.delete(e);return;case`completed`:case`cooldown`:l.delete(e);return;default:B(t)}},g=(e,t)=>{let n=l.get(e);return n?.phase===`cooldown`?t>=n.until?(l.delete(e),!1):!0:!1},_=(e=!0)=>{let t=Date.now();return a().filter(n=>o(n)&&(!e||!g(n,t))).map(e=>[e,yr(e,c)]).sort((e,t)=>e[1]-t[1]||pt(e[0],t[0])).map(([e])=>e)},v=(t,n)=>{let r=l.get(t);u!==`closed`&&r?.phase===`in-flight`&&r.pullId===n&&(bn(r.timer),o(t)?l.set(t,{phase:`cooldown`,until:Date.now()+_r}):l.delete(t),f()<e&&x())},y=(e,n)=>{let r=setTimeout(()=>v(e,n),t);return xn(r),r},b=(e,t,n=0,a=!1)=>{if(u===`closed`||!i()||n>=r||!o(e))return h(e),!1;let c=l.get(e);c?.phase===`in-flight`&&bn(c.timer);let d=Symbol(),f=y(e,d);return l.set(e,{phase:`in-flight`,pullId:d,timer:f,pages:n+1,staleDigest:a}),Promise.resolve().then(()=>s(e,t)).catch(()=>v(e,d)),!0},x=()=>{if(u===`closed`||!i())return;let t=p();for(let n of _()){if(t>=e)break;!l.has(n)&&b(n)&&t++}},S=(e,t=!1)=>{if(u===`closed`||!i())return;let n=l.get(e);if(!n)b(e);else switch(n.phase){case`in-flight`:t&&!n.staleDigest&&l.set(e,{...n,staleDigest:!0});return;case`completed`:t&&b(e);return;case`cooldown`:b(e);return;default:B(n)}},C=(e,t)=>{let n=l.get(e);u!==`closed`&&n?.phase===`in-flight`&&(t&&n.pages<r?b(e,t,n.pages,n.staleDigest):(bn(n.timer),n.staleDigest?(l.delete(e),b(e)):l.set(e,{phase:`completed`})))},w=(e,t=!1)=>{if(u===`closed`)return;let n=l.get(e);n?.phase===`in-flight`?n.staleDigest||l.set(e,{...n,staleDigest:!0}):l.delete(e),t&&S(e,!0),x()},T=t=>{h(t),u!==`closed`&&f()<e&&x()},E=()=>{u===`active`&&a().length!==0&&(u=`repull-queued`,queueMicrotask(()=>{if(u===`repull-queued`&&(u=`active`,i())){for(let[e,t]of l)switch(t.phase){case`completed`:l.delete(e);break;case`in-flight`:t.staleDigest||l.set(e,{...t,staleDigest:!0});break;case`cooldown`:break;default:B(t)}x()}}))},D=n>0?setInterval(()=>{if(u===`closed`||!i()||m())return;let e=_();if(e.length===0&&(e=_(!1)),e.length===0)return;let t=e[d++%e.length];b(t)},n):void 0;return xn(D),{pullPeer:S,onSyncPage:C,onPeerJoined:w,onPeerDisconnected:T,scheduleRepull:E,isPullInFlight:e=>l.get(e)?.phase===`in-flight`,destroy:()=>{u=`closed`,D!==void 0&&clearInterval(D);for(let e of l.values())e.phase===`in-flight`&&bn(e.timer);l.clear()}}},Sr={name:`ECDSA`,namedCurve:`P-256`},Cr={name:`ECDSA`,hash:`SHA-256`},wr=`AES-GCM`,Tr=12,Er=`HMAC`,ei=6e5,ti=new Uint8Array(32),ni=xe(L(`room-aes`,3)),ri=xe(L(`room-hmac`,3)),ii=ot(4096),ai=ot(64),oi=115792089210356248762697446949407573529996955224135760342422259061068512044369n,si=oi>>1n,ci=e=>{if(e.byteLength!==64)return e;let t=rt(e.subarray(32,64));if(t<=si)return e;let n=e.slice(),r=oi-t;for(let e=63;e>=32;e--)n[e]=Number(r&255n),r>>=8n;return n},li=e=>{if(e.byteLength!==64)return!1;let t=rt(e.subarray(0,32)),n=rt(e.subarray(32,64));return t>0n&&t<oi&&n>0n&&n<=si},ui=async e=>new Uint8Array(await crypto.subtle.digest(`SHA-256`,typeof e==`string`?xe(e):e)),di=async(e,t)=>ci(new Uint8Array(await crypto.subtle.sign(Cr,e,t))),fi=(e,t,n)=>crypto.subtle.verify(Cr,e,t,n),pi=async e=>{let t=ii.get(e);if(t!==void 0)return t;let n=Ee(await ui(e));return ii.set(e,n),n},mi=(e,t,n)=>{let r=V([e,t,n]),i=ai.get(r);if(i)return i;let a=(async()=>{let[r,i]=await Promise.all([crypto.subtle.importKey(`raw`,xe(e),`PBKDF2`,!1,[`deriveBits`]),ui(V([L(`pbkdf2-master`,3),t,n]))]),a=new Uint8Array(await crypto.subtle.deriveBits({name:`PBKDF2`,salt:i,iterations:ei,hash:`SHA-256`},r,256));try{let e=await crypto.subtle.importKey(`raw`,a,`HKDF`,!1,[`deriveKey`]),[t,n]=await Promise.all([crypto.subtle.deriveKey({name:`HKDF`,hash:`SHA-256`,salt:ti,info:ni},e,{name:wr,length:256},!1,[`encrypt`,`decrypt`]),crypto.subtle.deriveKey({name:`HKDF`,hash:`SHA-256`,salt:ti,info:ri},e,{name:Er,hash:`SHA-256`,length:256},!1,[`sign`,`verify`])]);return{aesKey:t,hmacKey:n}}finally{a.fill(0)}})();return a.catch(()=>{ai.delete(r)}),ai.set(r,a),a},hi=async(e,t,n)=>{if(!e){let e=await ui(V([L(`room-aes`,3),t,n]));return crypto.subtle.importKey(`raw`,e,{name:wr},!1,[`encrypt`,`decrypt`])}return(await mi(e,t,n)).aesKey},gi=(e,t)=>t===void 0?{name:wr,iv:e}:{name:wr,iv:e,additionalData:xe(t)},_i=async(e,t,n)=>{let r=crypto.getRandomValues(new Uint8Array(Tr)),i=new Uint8Array(await crypto.subtle.encrypt(gi(r,n),await e,xe(t))),a=new Uint8Array(Tr+i.byteLength);return a.set(r,0),a.set(i,Tr),Ee(a)},vi=async(e,t,n)=>{if(typeof t!=`string`||!nt.test(t))throw z(`invalid ciphertext`);let r=et(t);if(r.byteLength<28||Ee(r)!==t)throw z(`invalid ciphertext`);return W(await crypto.subtle.decrypt(gi(r.subarray(0,Tr),n),await e,r.subarray(Tr)))},yi=`${ye}:user_identity:v1:`,bi=`${ye}_identity_v1`,xi=`identities`,Si=e=>z(`IndexedDB ${e} failed`),Ci=xe(L(`idb-key-probe`,1)),wi=e=>({userId:e.userId,signPubJwk:e.signPubJwk,sign:t=>di(e.privateKey,t)}),Ti=(e,t,n)=>new Promise((r,i)=>{let a=e.transaction(xi,`readwrite`),o,s=e=>{switch(o.phase){case`pending`:case`staged`:o={phase:`staged`,value:e};return;case`done`:return;default:B(o)}},c=e=>{switch(o.phase){case`pending`:case`staged`:o={phase:`done`},i(e instanceof Error?e:a.error??Si(n));return;case`done`:return;default:B(o)}};o={phase:`pending`},a.oncomplete=()=>{switch(o.phase){case`staged`:{let{value:e}=o;o={phase:`done`},r(e);return}case`pending`:o={phase:`done`},i(Si(n));return;case`done`:return;default:B(o)}},a.onabort=()=>c(a.error),a.onerror=e=>c(e?.target?.error??a.error);try{t(a.objectStore(xi),s)}catch(e){c(e)}}),Ei=async(e,t,n)=>{if(!e||typeof e!=`object`||!e.userId||!e.signPubJwk||!e.privateKey||!await t(e.userId,e.signPubJwk))return!1;try{return await n(await di(e.privateKey,Ci),Ci,e.signPubJwk)}catch{return!1}},ea=async(e,t)=>{let n=`${yi}${e}`,r=async()=>{let e=await new Promise((e,t)=>{let n=indexedDB.open(bi,1);n.onupgradeneeded=()=>{let e=n.result;e.objectStoreNames.contains(xi)||e.createObjectStore(xi)},n.onsuccess=()=>e(n.result),n.onerror=()=>t(n.error??Si(`open`))});try{return await t(e)}finally{e.close()}},i=typeof navigator<`u`?navigator.locks:void 0;return typeof i?.request==`function`?i.request(n,r):r()},ta=62n,na=4096,ra=2097152,ia=8192,aa=xe(L(`identity-self-test`,1)),oa=z(`invalid custom user identity; userId does not match signPubJwk`),sa=z(`invalid custom user identity; use "local", "none", loader, or importUserIdentity()`),ca=z(`invalid custom user identity signature; sign() must return a valid 64-byte IEEE P1363 ECDSA P-256 SHA-256 signature`),la=(e,t)=>{let n=ta**BigInt(t),r=rt(e)%n,i=``;for(let e=0;e<t;e++)i=tt[Number(r%ta)]+i,r/=ta;return i},ua=e=>{let t,n;if(typeof e==`string`){if(e.length!==87||e[43]!==`.`)return null;t=e.slice(0,43),n=e.slice(44)}else{if(!e||typeof e!=`object`||e.d!==void 0||e.kty&&e.kty!==`EC`||e.crv&&e.crv!==`P-256`||typeof e.x!=`string`||typeof e.y!=`string`||!e.x||!e.y)return null;t=e.x,n=e.y}try{let e=et(t),r=et(n);if(e.byteLength!==32||r.byteLength!==32||Ee(e)!==t||Ee(r)!==n)return null;let i=new Uint8Array(65);return i[0]=4,i.set(e,1),i.set(r,33),i}catch{return null}},da=(e=``,t=``,n=`P-256`,r=`EC`)=>({crv:n,kty:r,x:e,y:t}),fa=e=>{if(typeof e==`object`&&e){let t=ga.get(e);if(t)return t.compactPub}return ua(e)?typeof e==`string`?e:`${e.x}.${e.y}`:null},pa=e=>{let t=fa(e);if(!t)throw en;return t},ma=e=>typeof e==`string`&&ua(e)?da(e.slice(0,43),e.slice(44)):null,ha=ot(),ga=new WeakMap,_a=new Map,va=e=>{if(typeof e==`object`&&e){let t=ga.get(e);if(t)return t}let t=fa(e);return t?ha.get(t):void 0},ya=(e,t)=>{if(typeof e==`object`&&e){let t=ga.get(e);if(t)return Promise.resolve(t)}let n=ua(e);if(!n)return Promise.resolve(null);let r=typeof e==`string`?e.slice(0,43):e.x,i=typeof e==`string`?e.slice(44):e.y,a=`${r}.${i}`,o=ha.get(a);if(o)return Promise.resolve(o);let s=_a.get(a);if(s)return s;let c=(async()=>{try{let[e,o,s]=await Promise.all([t?Promise.resolve(t):crypto.subtle.importKey(`raw`,n,Sr,!1,[`verify`]),ui(`${L(`pid`,1)}:${a}`),ui(`${L(`uid`,1)}:${a}`)]),c=Object.freeze(da(r,i)),l={compactPub:a,cleanJwk:c,verifyKey:e,peerId:la(o,20),userId:la(s,22)};return ga.set(c,l),ha.set(a,l),l}catch{return null}finally{_a.delete(a)}})();return _a.set(a,c),c},ba=e=>typeof e==`string`&&nr.test(e),xa=(()=>{let e=new Map,t=0;return{get:t=>{let n=e.get(t);return n!==void 0&&(e.delete(t),e.set(t,n)),n},set:(n,r)=>{let i=e.get(n);for(i!==void 0&&(t-=i.byteLength,e.delete(n));e.size>=ia||e.size>0&&t+r.byteLength>ra;){let n=e.keys().next().value;if(n===void 0)break;let r=e.get(n);r&&(t-=r.byteLength),e.delete(n)}e.set(n,r),t+=r.byteLength}}})(),Sa=new Map,Ca=(e,t,n)=>{if(!e||e.byteLength!==64)return!1;let r=va(n);if(r&&t.byteLength<=na){let n=xa.get(`${r.compactPub}:${Ee(e)}`);if(n)return it(n,t)}return wa(e,t,n,r)},wa=async(e,t,n,r)=>{let i=r??await ya(n);if(!i)return!1;if(t.byteLength>na){if(!li(e))return!1;try{return await fi(i.verifyKey,e,t)}catch{return!1}}let a=`${i.compactPub}:${Ee(e)}`,o=xa.get(a);if(o)return it(o,t);if(!li(e))return!1;let s=Sa.get(a);if(s&&it(s[0],t))return s[1];let c=t.slice(),l=fi(i.verifyKey,e,c).then(e=>e?(xa.set(a,c),Sa.get(a)?.[1]===l&&Sa.delete(a),!0):(Sa.get(a)?.[1]===l&&Sa.delete(a),!1),()=>(Sa.get(a)?.[1]===l&&Sa.delete(a),!1));return Sa.set(a,[c,l]),l},Ta=(e,t,n)=>{let r=va(t);return r?r[n]===e:ya(t).then(t=>!!(t&&t[n]===e))},Ea=(e,t)=>ba(e)&&Ta(e,t,`userId`),eo=async e=>{let t=await crypto.subtle.generateKey(Sr,e,[`sign`,`verify`]),n=await crypto.subtle.exportKey(`jwk`,e?t.privateKey:t.publicKey),r=await ya(da(n.x,n.y),t.publicKey);if(!r)throw en;return[t,n,r]},to=`__default__`,no=8,ro=e=>e||to,io=new Map,ao=ot(),oo=ot(),so=e=>{let t=io.get(e);return t||(t={epoch:0,inFlightLoad:null,opTail:Promise.resolve()},io.set(e,t)),t},co=(e,t)=>{let n=e.opTail.catch(G).then(t);return e.opTail=n.catch(G),n},lo=0,uo=()=>`c${++lo}`,fo=(e,t=``,n=so(e).epoch)=>`${t}\0${n}\0${e}`,po=(e,t)=>{let n=fo(ro(e),t),r=ao.get(n);if(r)return r;let i=eo(!1).then(([e,,t])=>({peerId:t.peerId,signPrivateKey:e.privateKey,signPublicKey:e.publicKey,signPubJwk:t.cleanJwk,sign:t=>di(e.privateKey,t)}));return i.catch(()=>{ao.get(n)===i&&ao.delete(n)}),ao.set(n,i),i},mo=new WeakMap,ho=new WeakSet,go=async()=>{let[e,,t]=await eo(!1);return{userId:t.userId,signPubJwk:t.cleanJwk,privateKey:e.privateKey}},_o=e=>!!(e&&typeof e==`object`&&typeof e.userId==`string`&&ba(e.userId)&&e.signPubJwk&&ua(e.signPubJwk)&&typeof e.sign==`function`),vo=(e,t,n=e.signPubJwk)=>{let r=ho.has(e),i={userId:e.userId,signPubJwk:n,sign:r?e.sign:async t=>ci(new Uint8Array(await e.sign(t))),persistence:t},a=mo.get(e);return a!==void 0&&mo.set(i,a),r&&ho.add(i),i},yo=async e=>{if(!_o(e))throw sa;let t=await ya(e.signPubJwk);if(!t||t.userId!==e.userId)throw oa;if(!ho.has(e)){let n;try{n=new Uint8Array(await e.sign(aa.slice()))}catch(e){throw z(`custom user identity sign() failed startup check: ${e instanceof Error?e.message:String(e)}`)}let r=ci(n);if(r.byteLength!==64||!await fi(t.verifyKey,r,aa))throw ca}return vo(e,e.persistence??`custom`,t.cleanJwk)},bo=()=>{try{return typeof globalThis<`u`&&`indexedDB`in globalThis&&!!globalThis.indexedDB}catch{return!1}},xo=e=>{let t=e?.identity;if(t!==void 0&&t!==`none`&&t!==`local`&&typeof t!=`function`){if(_o(t)){let e=va(t.signPubJwk);if(e&&e.userId!==t.userId)throw oa}else throw sa}},So=(e,t=``,n=so(e).epoch)=>{let r=fo(e,t,n),i=oo.get(r);if(i)return i;let a=go().then(e=>{let t=wi(e);return ho.add(t),t}).then(e=>vo(e,`none`));return a.catch(()=>{oo.get(r)===a&&oo.delete(r)}),oo.set(r,a),a},Co=z(`identity epoch superseded by clearUserIdentity`),wo=(e,t,n)=>{let r=co(t,async()=>{if(t.epoch!==n)throw Co;let r=await((e,t,n,r)=>ea(e,async i=>{let a=async a=>await Ei(a,n,r)?a:((e,t,n)=>Ti(e,(e,r)=>{r(n),e.put(n,t)},`put`))(i,e,await t()),o=await((e,t)=>new Promise((n,r)=>{let i=e.transaction(xi,`readonly`).objectStore(xi).get(t);i.onsuccess=()=>n(i.result),i.onerror=()=>r(i.error??Si(`get`))}))(i,e);if(o!==void 0)return wi(await a(o));let[s,c]=await((e,t,n)=>Ti(e,(e,r)=>{let i=e.get(t);i.onsuccess=()=>{let a=i.result;a===void 0?(r([n,!1]),e.add(n,t)):r([a,!0])}},`add`))(i,e,await t());return wi(c?await a(s):s)}))(e,go,Ea,Ca);return ho.add(r),vo(r,`local`)}).finally(()=>{t.inFlightLoad?.promise===r&&(t.inFlightLoad=null)});return t.inFlightLoad={epoch:n,promise:r},r},To=async(e,t,n,r)=>{let i=n?.identity;if(typeof i==`function`)return yo(await i({appId:e,roomId:t}));if(i!==void 0&&i!==`none`&&i!==`local`)return yo(i);let a=ro(e),o=so(a);if((i===`none`||i===`local`?i:bo()?`local`:`none`)===`none`)return So(a,r,o.epoch);if(!bo())return mt(`IndexedDB unavailable; falling back to identity: 'none'`),So(a,r,o.epoch);for(let e=0;e<no;e++){let e=o.epoch,t=o.inFlightLoad?.epoch===e?o.inFlightLoad.promise:wo(a,o,e);try{let n=await t;if(o.epoch===e)return n}catch{if(o.epoch!==e)continue;return mt(`IndexedDB unavailable; falling back to identity: 'none'`),So(a,r,e)}}return So(a,r,o.epoch)},Eo=[0,0],es=6e4,ts=1e4,ns=5e3,rs=64,is=(e,t,n=1)=>V([L(e,n),...t]),as=e=>Array.isArray(e)&&e.length===2&&lr(e[0])&&typeof e[1]==`number`&&Number.isSafeInteger(e[1])&&e[1]>=0,os=(e,t)=>e[0]-t[0]||e[1]-t[1],ss=async(e,t)=>{let n=xe(t);return Ee(typeof e==`function`?ci(await e(n)):await di(e,n))},cs=(e,t,n)=>{try{let r=Ca(et(n),xe(t),e);return typeof r==`boolean`?r:r.catch(()=>!1)}catch{return!1}},ls=(e,t=1/0)=>{let n=new Set,r=(e,t)=>{if(t>rs)return null;if(e===null||typeof e==`boolean`)return String(e);if(typeof e==`number`)return Number.isFinite(e)?V(e):null;if(typeof e==`string`)return V(e);if(typeof e!=`object`||n.has(e))return null;let i=Array.isArray(e);if(!i){let t=Object.getPrototypeOf(e);if(t!==Object.prototype&&t!==null)return null}n.add(e);try{if(i){let n=[];for(let i=0;i<e.length;i++){let a=r(e[i],t+1);if(a===null)return null;n.push(a)}return`[${n.join(`,`)}]`}let n=_n(e).sort(),a=[];for(let i=0;i<n.length;i++){let o=n[i],s=e[o];if(s===void 0)continue;let c=r(s,t+1);if(c===null)return null;a.push(`${V(o)}:${c}`)}return`{${a.join(`,`)}}`}finally{n.delete(e)}},i=r(e,0);if(i===null)return 0;let a=U(i);return a>t?1:[i,a]},us=e=>{let t=ls(e);if(!Array.isArray(t))throw z(`value must be valid finite JSON`);return t[0]},ds=(e=0)=>{let t=e,n=0;return{peek:()=>t,observe:(e,r=ns)=>{let i=Math.min(e,Date.now()+r);i>t&&(t=i,n=0)},next:(e=0)=>{let r=Date.now(),i=Math.max(r,t+1,e),a=r+ns;return i<=a?t=i:a>t&&(t=a),n=0,i},nextHlc:(e,r=Eo,i=ts)=>{let a=Date.now(),o=Math.max(a,t,r[0]);if(o>a+i)throw z(`state clock skew exceeded for "${e}"`);let s=o>t&&o>r[0]?0:Math.max(o===t?n:-1,o===r[0]?r[1]:-1)+1,c=a+ns;return o<=c?(t=o,n=s):c>t&&(t=c,n=0),[o,s]}}},fs=(e,t,n=512)=>{let r=ot(n);return{consume:(n,i=1)=>{let a=Date.now(),o=r.get(n);if(!o)return t<i?!1:(r.set(n,[t-i,a]),!0);let s=Math.max(0,a-o[1])/1e3;return s>0&&(o[0]=Math.min(t,o[0]+s*e),o[1]=a),o[0]<i?!1:(o[0]-=i,!0)},delete:e=>{r.delete(e)},clear:()=>{r.clear()}}},{min:ps}=Math,ms=3333,hs=6e4,gs=z(`relay socket closed`),_s=ot(256),vs=e=>e.phase===`backoff-wait`||e.phase===`parked-offline`,ys=new Set,bs=new WeakMap,xs=e=>!!e.isClosed,Ss=`auto`,Cs=!1,ws=null,Ts=(e,t,n,r=!1)=>e.relayConfig?.urls||(r?Tn(t,En(e.appId)):t).slice(0,e.relayConfig?.redundancy??n),Es=()=>{Cs=!0,ys.forEach(e=>e[0]())},ec=()=>{Cs=!1,_s.clear(),ys.forEach(e=>e[1]())},tc=()=>{if(ws||typeof addEventListener!=`function`)return;let e=new AbortController,{signal:t}=e;addEventListener(`online`,ec,{signal:t}),addEventListener(`offline`,Es,{signal:t}),typeof document<`u`&&typeof document.addEventListener==`function`&&document.addEventListener(`visibilitychange`,()=>{!Cs&&document.visibilityState===`visible`&&ec()},{signal:t}),ws=()=>e.abort()},nc=e=>{e.onopen=e.onclose=e.onmessage=null,e.close()},rc=(e,t,n)=>{let r={url:e,isClosed:!1,send:G},i=new Set,a={phase:`parked-offline`,didOpen:!1},o=e=>{i.forEach(t=>t(e)),i.clear()},s=()=>{let{promise:e,resolve:t,reject:n}=Promise.withResolvers();return e.catch(G),Object.defineProperty(e,be,{value:()=>a.phase===`open`||a.phase===`closed`||Cs?Promise.resolve(null):a.phase===`backoff-wait`&&a.attemptFailure?Promise.resolve(a.attemptFailure):new Promise(e=>{i.add(e)}),enumerable:!1,configurable:!0}),{promise:e,resolve:t,reject:n}},c=s();r.ready=c.promise;let l=()=>{c=s(),r.ready=c.promise};Ss===`auto`&&tc();let u=e=>e.phase===`open`||e.didOpen,d=()=>{switch(a.phase){case`closed`:case`connecting`:case`open`:return;case`backoff-wait`:if(clearTimeout(a.timer),Cs){a={phase:`parked-offline`,didOpen:a.didOpen};return}break;case`parked-offline`:if(Cs)return;break;default:B(a)}let i=a.didOpen,s=new WebSocket(e);r.socket=s,r.url=s.url??e,a={phase:`connecting`,socket:s,didOpen:i},s.onclose=()=>{if(!(e=>e.phase===`connecting`||e.phase===`open`)(a)||a.socket!==s)return;let t=a.phase===`open`,n=u(a);if(r.send=G,t&&l(),Cs){a={phase:`parked-offline`,didOpen:n},t||o(null);return}let i=t?null:z(`failed to connect to relay ${r.url}`);i&&o(i);let c=_s.get(e)??ms;_s.set(e,c);let f=setTimeout(d,Math.random()*c);_s.set(e,ps(c*2,hs)),a={phase:`backoff-wait`,didOpen:n,timer:f,attemptFailure:i}},s.onmessage=e=>{try{t(String(e.data))}catch{}},s.onopen=()=>{if(a.phase!==`connecting`||a.socket!==s)return;let t=a.didOpen;a={phase:`open`,socket:s},o(null),c.resolve(r),_s.set(e,ms),t&&n?.()},r.send=e=>{s.readyState===1&&s.send(e)}},f=[()=>{switch(a.phase){case`closed`:case`parked-offline`:return;case`backoff-wait`:clearTimeout(a.timer),a={phase:`parked-offline`,didOpen:a.didOpen},o(null);return;case`connecting`:case`open`:{let e=a.phase===`open`,t=u(a),n=a.socket;r.send=G,a={phase:`parked-offline`,didOpen:t},e&&l(),o(null),nc(n);return}default:B(a)}},()=>{a.phase!==`closed`&&(_s.set(e,ms),vs(a)&&d())}];return ys.add(f),bs.set(r,()=>{!Cs&&vs(a)&&f[1]()}),r.close=()=>{if(a.phase===`closed`)return;let t=a;switch(r.isClosed=!0,r.send=G,a={phase:`closed`},o(null),c.reject(gs),ys.delete(f),bs.delete(r),_s.delete(e),t.phase){case`parked-offline`:break;case`backoff-wait`:clearTimeout(t.timer);break;case`connecting`:case`open`:nc(t.socket);break;default:B(t)}},Cs||d(),r},t=()=>{let e=new WeakMap;return{forRelay:t=>{let n=e.get(t);return n||(n=Object.create(null),e.set(t,n)),n}}},ac=new WeakMap,oc=e=>{if(e&&typeof e==`object`){let t=ac.get(e);t&&(ac.delete(e),t())}},n=(e,t,n)=>{let r=new Map,i=new WeakMap,a=new WeakMap,o=new WeakSet,s=n??xs,c=e=>{let t=i.get(e);t!==void 0&&r.get(t)===e&&r.delete(t)};return{register:(e,t)=>{let n=r.get(e);return n&&s(n)&&(c(n),a.delete(n),n=void 0),n?bs.get(n)?.():(n=t(),r.set(e,n),i.set(n,e)),n},lease:(e,n)=>{bs.get(e)?.(),a.set(e,(a.get(e)??0)+1);let r=Promise.resolve(n).then(e=>e);r.catch(G);let i=n[be];typeof i==`function`&&Object.defineProperty(r,be,{value:i,enumerable:!1,configurable:!0});let l=!1;return ac.set(r,()=>{if(l)return;l=!0;let n=a.get(e);!n||n<=0||(n>1?a.set(e,n-1):(a.delete(e),c(e),!o.has(e)&&!s(e)&&(o.add(e),t?.(e))))}),r},evict:c,getSockets:()=>gn([...r.entries()].flatMap(([t,n])=>{let r=s(n)?void 0:e(n);return r?[[t,r]]:[]}))}},cc=16384,lc=65536,uc=17408,dc=1e4,fc=12e4,pc=0,mc=1,hc=2,gc=3,_c=4,vc=5,yc=64,bc=36,xc=48,Sc=6,Cc=14,wc=cc-Cc,Tc=lc-Cc,Ec=256*1024**2,el=1024**2,tl=1024,nl=64,rl=128,il=8,al=32,ol=`payload exceeds receiver size limit`,sl=on(`payload`),cl=0,ll=1,ul=2,dl={pending:{waiting:!0,reserved:!1,active:!1,admitted:!1},deciding:{waiting:!0,reserved:!1,active:!1,admitted:!1},queued:{waiting:!0,reserved:!1,active:!1,admitted:!0},accepted:{waiting:!1,reserved:!0,active:!0,admitted:!0},receiving:{waiting:!1,reserved:!0,active:!0,admitted:!0},buffered:{waiting:!1,reserved:!0,active:!1,admitted:!0},closed:{waiting:!1,reserved:!1,active:!1,admitted:!1}},fl=(e,t)=>{let n=Object.assign(z(t),{kind:e});return e===`aborted`&&(n.name=`AbortError`),n},pl=e=>{if(e?.aborted)throw fl(`aborted`,Tt)},ml=e=>new DataView(e.buffer,e.byteOffset,e.byteLength),hl=(e,t,n=Sc)=>{let r=new Uint8Array(n);return r[0]=3,r[1]=e,ml(r).setUint32(2,t),r},gl=(e,t,n)=>{let r=()=>{let i=fc-(Date.now()-e());if(i>0){let e=setTimeout(r,i);xn(e),n(e)}else t()},i=setTimeout(r,fc);return xn(i),i},_l=(e,t)=>{let n;try{n=e()}catch{return t(!1)}return typeof n==`boolean`?t(n):Promise.resolve(n).then(e=>t(e===!0),()=>t(!1))},vl=(e,t,n)=>t===ul?n?e.slice():e:t===ll?H(W(e)):W(e),yl=(e,t,n,r)=>{try{e.onProgress(t,n,r)}catch(e){ht(`progress handler`,e)}},bl=(e,t,n,r)=>{yl(e,1,n,r);try{e.receiver?.(t,n,r)}catch(e){gt(e)}},xl=({resolveTransport:e,getPeerIds:t,canReceiveFromPeer:n,onPeerError:r,broadcastInline:i,checkAborted:a=pl,onUnknownType:o,maxReceiveBytes:s=Ec})=>{if(!Number.isSafeInteger(s)||s<=0)throw tn(`maxReceiveBytes`);let c=new Map,l=new Map,u=new Map,d=new Map,f=new Map,p=new Map,m=new Set,h=new Map,g=new WeakSet,_=null,v=0,y=0,b=0,x=0,S=!1,C=!1,w=()=>fl(`disconnected`,_t),T=on(`frame`),E=e=>e.state.phase!==`closed`,D=e=>Math.min(s,e?.maxPayloadBytes??s),O=()=>{S&&(C=!0)},k=(t,n,i=!0)=>{let a=e(t,!0);a&&!g.has(a)&&(g.add(a),mt(`${n}; disconnecting peer ${t}`),r(t,i?tr(n):z(n)))},A=(e,t,n,r,i=``)=>{if(!t||!t.isOpen)return;let a=xe(i).subarray(0,200),o=hl(r,n,Sc+a.length);o.set(a,Sc);try{if(t.bufferedAmount>el)throw z(`control send buffer is full`);t.sendFrame(o,n)}catch{k(e,`unable to send action control`,!1)}},j=(t,n,r,i=``)=>{A(t,e(t,!0),n,r,i)},M=(e,t,n,r)=>{n?.[3](t),l.get(e.type)?.onReject?.(e.peerId,e.metadata,t),r!==void 0&&j(e.peerId,r,_c,t)},N=e=>{for(let t of Array.from(m))t.message.peerId===e&&(m.delete(t),m.add(t))},ee=e=>{b--;let t=(h.get(e)??1)-1;t>0?h.set(e,t):h.delete(e)},te=(e,t)=>{let n=dl[e.state.phase],r=dl[t.phase],{peerId:i,size:a}=e.message,o=f.get(i);n.reserved!==r.reserved&&(x+=r.reserved?a:-a,r.reserved||O()),n.waiting!==r.waiting&&(r.waiting?m.add(e):m.delete(e)),n.active!==r.active&&o&&(r.active?o.activeBulk=e:o.activeBulk===e&&(o.activeBulk=null,N(i))),e.state=t,t.phase===`buffered`&&O()},ne=e=>{if(e.state.phase===`closed`)return!1;let{peerId:t}=e.message,n=f.get(t);e.unbindScopeAbort?.(),e.unbindScopeAbort=null,e.timer=bn(e.timer);let r=e.controller;if(e.controller=null,e.kind===`inline`){e.state={phase:`closed`};let t=n?.inlineQueues.get(e.queueKey);if(t){let r=t.indexOf(e);r>=0&&t.splice(r,1),t.length||n.inlineQueues.delete(e.queueKey)}}else n?.bulkTransfers.delete(e.transferId),te(e,{phase:`closed`});return n&&(n.pendingCount--,y--,n.pendingCount||f.delete(t)),r?.abort(),!0},re=(e,t)=>{ne(e)&&M(e.message,t,e.scope,e.kind===`bulk`?e.transferId:void 0)},ie=e=>{if(e.state.phase!==`pending`)return null;let{peerId:t}=e.message;if(b>=rl||(h.get(t)??0)>=il)return re(e,`too many pending receive decisions`),null;let n=new AbortController;return e.controller=n,b++,h.set(t,(h.get(t)??0)+1),e.kind===`inline`?e.state={phase:`deciding`,data:e.state.data}:te(e,{phase:`deciding`}),n},ae=e=>{if(e.kind===`inline`)switch(e.state.phase){case`pending`:case`deciding`:return e.state={phase:`ready`,data:e.state.data},!0;case`ready`:return!0;case`closed`:return!1;default:return B(e.state)}switch(e.state.phase){case`pending`:case`deciding`:return te(e,{phase:`queued`}),!0;case`queued`:case`accepted`:case`receiving`:case`buffered`:return!0;case`closed`:return!1;default:return B(e.state)}},oe=e=>{if(e.state.phase!==`queued`)return;let t=f.get(e.message.peerId);!t||t.activeBulk!==null||x+e.message.size>s||(e.lastSeenAt=Date.now(),te(e,{phase:`accepted`}),j(e.message.peerId,e.transferId,gc))},se=e=>{switch(e.state.phase){case`receiving`:return e.state;case`accepted`:{let t=e.message.size;try{let n={phase:`receiving`,data:new Uint8Array(t),seenChunks:new Uint8Array(Math.ceil(Math.ceil(t/e.chunkSize)/8)),offset:0};return te(e,n),n}catch{return re(e,`unable to allocate receive buffer`),I(),null}}case`pending`:case`deciding`:case`queued`:case`buffered`:case`closed`:return null;default:return B(e.state)}},P=e=>{if(e.state.phase!==`receiving`)return;let{data:t}=e.state;te(e,{phase:`buffered`,data:t})},F=(e,t)=>{if(e.state.phase!==`pending`)return e.kind===`inline`?e.state.phase===`ready`:dl[e.state.phase].admitted;if(e.message.size>D(t))return re(e,ol),!1;let n=e.scope?e.scope[2]:t.receiveGate;if(!n)return t.receiver?ae(e):!1;let r=ie(e);if(!r)return!1;let{peerId:i}=e.message,a=!1,o=_l(()=>n({byteLength:e.message.size,peerId:i,signal:r.signal,...e.message.metadata===void 0?{}:{metadata:e.message.metadata}}),t=>(a||(a=!0,ee(i)),e.state.phase===`deciding`?t?ae(e):(re(e,`payload rejected by receiver`),!1):!1));return typeof o==`boolean`?o:(o.then(()=>I()),!1)},ce=(e,t,n,r)=>{let i;try{i=vl(n,e.message.format,r)}catch{ne(e),k(e.message.peerId,sl);return}ne(e),bl(t,i,e.message.peerId,e.message.metadata)},le=e=>{let t=l.get(e.message.type);if(t&&(e.state.phase!==`pending`||F(e,t))&&e.state.phase===`ready`){if(t.receiver)ce(e,t,e.state.data,!0);else if(!e.scope){let{data:t}=e.state,{lastSeenAt:n,message:r}=e;ne(e),me(r,t,!0,!0,n)}}},ue=e=>{let t=l.get(e.message.type);if(t)switch(e.state.phase){case`pending`:F(e,t)&&t.receiver&&oe(e);return;case`queued`:t.receiver&&oe(e);return;case`buffered`:t.receiver&&ce(e,t,e.state.data,!1);return;case`deciding`:case`accepted`:case`receiving`:case`closed`:return;default:B(e.state)}},de=(e,t)=>{let n=f.get(e)?.inlineQueues.get(t);for(;n?.[0];){let e=n[0];if(le(e),E(e))break}},I=()=>{if(S)C=!0;else{S=!0;try{do{C=!1;for(let e of m)ue(e);for(let[e,t]of f){for(let e of t.bulkTransfers.values())e.state.phase===`buffered`&&ue(e);for(let n of t.inlineQueues.keys())de(e,n)}}while(C)}finally{S=!1,C=!1}}},fe=()=>{_||(_=setTimeout(pe,dc),xn(_))},pe=()=>{_=bn(_);let e=Date.now(),t=!1;for(let[n,r]of p){for(let[n,i]of r){for(;i.length>0&&e-i[0].receivedAt>1e4;)i.shift();i.length===0?r.delete(n):t=!0}r.size===0&&p.delete(n)}t&&fe()},me=(e,t,n=!1,r=!1,i=Date.now())=>{let a=Date.now(),o=p.get(e.peerId);o||(o=new Map,p.set(e.peerId,o));let s=o.get(e.type);for(s||(s=[],o.set(e.type,s));s.length>0&&a-s[0].receivedAt>1e4;)s.shift();s.length>=al&&s.shift(),s.push({admitted:n,message:e,data:r?t:t.slice(),receivedAt:i}),fe()},he=(e,t)=>({message:e,scope:t,unbindScopeAbort:null,controller:null,lastSeenAt:Date.now(),timer:null}),_e=e=>{E(e)&&!e.timer&&(e.timer=gl(()=>e.lastSeenAt,()=>{re(e,`action transfer timed out`),I()},t=>{E(e)?e.timer=t:clearTimeout(t)}))},ve=(e,t=!1)=>{let{peerId:n}=e.message,r=f.get(n);if(y>=tl||(r?.pendingCount??0)>=nl)return M(e.message,`too many pending transfers`,e.scope,e.kind===`bulk`?e.transferId:void 0),!1;if(r||(r={bulkTransfers:new Map,inlineQueues:new Map,activeBulk:null,pendingCount:0},f.set(n,r)),r.pendingCount++,y++,e.kind===`inline`){let t=r.inlineQueues.get(e.queueKey)??[];t.push(e),r.inlineQueues.set(e.queueKey,t)}else r.bulkTransfers.set(e.transferId,e),te(e,{phase:`pending`});if(t||_e(e),e.scope){let t=e.scope[1],n=()=>{re(e,`receive cancelled`),I()};if(t.aborted)return n(),!1;let r=new AbortController;t.addEventListener(`abort`,n,{once:!0,signal:r.signal}),e.unbindScopeAbort=()=>r.abort()}return!0},ye=(e,t)=>{let n=()=>!!(t.receiver||t.receiveGate);if(!n())return;let r=Date.now();for(let i of Array.from(p.keys())){if(!n())break;for(;n();){let n=p.get(i),a=n?.get(e);if(!a||a.length===0){n&&(n.delete(e),n.size===0&&p.delete(i));break}if(r-a[0].receivedAt>1e4){a.shift();continue}if(a[0].admitted&&!t.receiver)break;let o=a.shift();if(a.length===0&&(n.delete(e),n.size===0&&p.delete(i)),o.message.size>D(t))M(o.message,ol);else if(o.admitted||t.receiver&&!t.receiveGate&&!f.get(i)?.inlineQueues.has(e)){let r;try{r=vl(o.data,o.message.format,!1)}catch{n&&(n.delete(e),n.size===0&&p.delete(i)),k(i,sl);break}bl(t,r,i,o.message.metadata)}else{let t={...he(o.message),kind:`inline`,queueKey:e,state:{phase:`pending`,data:o.data}};ve(t,!0)&&(de(i,e),_e(t))}}}},L=(e,t)=>{let n=l.get(e.type);if(!n)return t!==void 0&&j(e.peerId,t,_c,`unregistered action`),null;let r=n.receiveScope?.(e.peerId,e.metadata);return r===null||r?.[1].aborted?(t!==void 0&&j(e.peerId,t,_c,`unexpected response`),null):e.size>D(n)?(M(e,ol,r,t),null):[n,r]},be=e=>{for(let t of u.get(e)?.values()??[])t.fail(w());u.delete(e),d.delete(e),p.delete(e);let t=f.get(e);if(t){for(let e of Array.from(t.bulkTransfers.values()))ne(e);for(let e of Array.from(t.inlineQueues.values()))e.slice().forEach(e=>{ne(e)})}I()},R=(e,t)=>new Promise((n,r)=>{let i=()=>{try{a(t)}catch(e){r(e)}};if(t.aborted){i();return}let o=new AbortController;t.addEventListener(`abort`,i,{once:!0,signal:o.signal}),e.then(n,r).finally(()=>{o.abort()})}),Se=async(e,t,n,r,i,o,s,c,l)=>{n();let u=s??e.waitForDrain(r);if(u!==!0){if(!await u)throw a(r),fl(`disconnected`,`data channel stopped draining`);n()}c?.();try{e.sendFrame(t,i,o)}catch{let e=w();throw l?.(e),e}},Ce=async(e,t,n,r,i,o,s,c,l)=>{let{promise:d,resolve:f,reject:p}=Promise.withResolvers();d.catch(G);let m=u.get(e)??new Map;if(m.has(r))throw z(`action transfer id in use`);u.set(e,m);let h=(e,t=!1,n)=>{if((e=>e.phase===`failed`||e.phase===`done`)(g))return;let r=!0;g.phase===`offering`?(r=g.sent,clearTimeout(g.timer),g={phase:`failed`,error:e,fromReceiver:t,didSendOffer:n??r},p(e)):g={phase:`failed`,error:e,fromReceiver:t,didSendOffer:n??r}},g={phase:`offering`,sent:!1,timer:gl(()=>g.phase===`offering`?g.lastSeen:0,()=>h(fl(`timeout`,`action offer timed out`)),e=>{g.phase===`offering`?g.timer=e:clearTimeout(e)}),lastSeen:Date.now()},_=()=>g,v=()=>{if(g.phase===`failed`)throw g.error;try{if(a(l),!t.isOpen)throw w()}catch(e){throw h(e),e}};m.set(r,{accept:()=>g.phase===`offering`&&g.sent?(clearTimeout(g.timer),g={phase:`streaming`},f(),!0):!1,fail:(e,t=!1)=>{h(e,t)},touch:()=>{g.phase===`offering`&&(g.lastSeen=Date.now())}});let y=l?new AbortController:null;y&&l&&l.addEventListener(`abort`,()=>{try{a(l)}catch(e){h(e)}},{once:!0,signal:y.signal});try{let a=(t.maxBulkFrameBytes??16384)>=lc,u=a?Tc:wc,f=n;a&&(f=n.slice(),f[1]|=yc),await Se(t,f,v,l,r,!0,void 0,()=>{g.phase===`offering`&&(g.sent=!0)},e=>{h(e,!1,!1)}),await d;for(let n=0;n<o;n+=u){v();let a=Math.min(u,o-n),d=hl(hc,r,Cc+a);ml(d).setFloat64(Sc,n),d.set(i instanceof Uint8Array?i.subarray(n,n+a):new Uint8Array(await i.slice(n,n+a).arrayBuffer()),Cc),await Se(t,d,v,l,r),m.forEach(e=>e.touch()),c?.((n+a)/o,e,s)}v(),_().phase===`streaming`&&(g={phase:`done`})}catch(n){h(n);let i=_();throw i.phase===`failed`&&i.didSendOffer&&!i.fromReceiver&&t.isOpen&&t.bufferedAmount<=el&&A(e,t,r,vc),i.phase===`failed`?i.error:n}finally{let t=_();t.phase===`offering`&&clearTimeout(t.timer),y?.abort(),m.delete(r),!m.size&&u.get(e)===m&&u.delete(e)}},we=(e,t,n,r)=>{if(t.length<Sc||(n===gc||n===vc)&&t.length!==Sc||n===_c&&t.length>206){k(e,on(`control`));return}let i=r.getUint32(2);if(n===gc){let t=u.get(e);t?.get(i)?.accept()&&t.forEach(e=>e.touch());return}if(n===_c){u.get(e)?.get(i)?.fail(fl(`rejected`,W(t.subarray(Sc))),!0);return}if(n===vc){let t=f.get(e)?.bulkTransfers.get(i);t&&(ne(t),t.scope?.[3](`response cancelled by sender`)),I();return}let a=t.length>=Cc?r.getFloat64(Sc):NaN,o=t.subarray(Cc),s=f.get(e)?.bulkTransfers.get(i);if(!s)return;let c=s.message.size,d=s.chunkSize;if(!dl[s.state.phase].active||!Number.isSafeInteger(a)||a<0||a>=c||a%d!==0||!o.length||o.length!==Math.min(d,c-a)){k(e,on(`chunk`));return}let p=se(s);if(!p)return;let h=a/d,g=h>>>3,_=1<<(h&7);if((p.seenChunks[g]&_)!==0){k(e,on(`chunk`));return}p.seenChunks[g]|=_,p.data.set(o,a),p.offset+=o.length;let v=Date.now();s.lastSeenAt=v;for(let e of m)e.state.phase===`queued`&&l.get(e.message.type)?.receiver&&(e.lastSeenAt=v);if(p.offset===c){let e=l.get(s.message.type);e?.receiver?ce(s,e,p.data,!1):P(s),I()}else{let t=l.get(s.message.type);t&&yl(t,p.offset/c,e,s.message.metadata)}};return{makeWireAction:(n,r={})=>{let o=!!r.sendToPending,s=!!r.receiveWhilePending,{maxPayloadBytes:u,receiveScope:f}=r,p=c.get(n);if(p){if(p.sendToPending!==o||p.receiveWhilePending!==s||p.maxPayloadBytes!==u||p.receiveScope!==f)throw an(n);return p.action}let m=xe(n);if(!n||n.includes(`\0`)||m.length>32)throw z(`action type must be 1–32 non-null UTF-8 bytes`);let h={...u===void 0?{}:{maxPayloadBytes:u},...f?{receiveScope:f}:{},receiver:null,receiveGate:null,onReject:null,onProgress:G};l.set(n,h);let g={onMessage:e=>{h.receiver=e,ye(n,h),I()},onReceive:e=>{h.receiveGate=e,e&&ye(n,h),I()},onReject:e=>{h.onReject=e},onProgress:e=>{h.onProgress=e},send:async(n,r,s,c,l)=>{if(a(l),n===void 0)throw z(`action data cannot be undefined`);let[u,f]=ar(n),p=f instanceof Uint8Array?f.byteLength:f.size,h=s===void 0?``:V(s),g=s===void 0?0:U(h);if(g>16336)throw z(`action metadata is too large`);let _=bc+g+p<=cc,y=_?0:v++>>>0,b=_?bc:xc,x=new Uint8Array(b+g+(_?p:0));x[0]=3,x[1]=(_?pc:mc)|u<<4,x.set(m,2);let S=ml(x);S.setUint16(34,g),_||(S.setUint32(36,y),S.setFloat64(40,p)),g>0&&((e,t)=>ge.encodeInto(e,t))(h,x.subarray(b,b+g)),_&&x.set(f instanceof Uint8Array?f:new Uint8Array(await f.arrayBuffer()),b+g);let C=r!=null;if(!C&&_&&!o&&i){let e=i(x,e=>c?.(1,e,s),l);if(typeof e==`boolean`?e:await e)return}let T=C?[r].flat():t(o),E=[...new Set(T)];if(C&&E.length===0)throw fl(`disconnected`,`target peer list must not be empty`);let D=[];for(let t of E){let n=e(t,o);if(!n||!n.isOpen){if(C)throw fl(`disconnected`,sn(t))}else D.push([t,n])}let O=[],k=e=>{e.catch(G),O.push(e)};for(let[e,t]of D)if(_){a(l);let n=d.get(e),r=n?void 0:t.waitForDrain(l);if(r===!0){try{t.sendFrame(x)}catch{throw w()}c?.(1,e,s);continue}let i=(async()=>{await n,await Se(t,x,()=>{if(a(l),!t.isOpen)throw w()},l,void 0,void 0,r),c?.(1,e,s)})(),o=i.catch(G).finally(()=>{d.get(e)===o&&d.delete(e)});d.set(e,o),k(n&&l?R(i,l):i)}else k(Ce(e,t,x,y,f,p,s,c,l));O.length>0&&await pn(O)}};return c.set(n,{sendToPending:o,receiveWhilePending:s,maxPayloadBytes:u,receiveScope:f,action:g}),g},handleData:(e,t)=>{if(t.byteLength<2||t.byteLength>65536){k(e,T);return}let r=new Uint8Array(t);if(r[0]!==3){k(e,`incompatible action protocol version`);return}let i=r[1]&15,a=r[1]>>>4&3,s=r[1]>>>6,l=ml(r);if(i>vc||a>ul||s>+(i===mc)||i>mc&&a!==cl||i!==hc&&r.length>16384){k(e,T);return}if(i>=hc){we(e,r,i,l);return}let u=i===pc?bc:xc;if(r.length<u){k(e,on(`header`));return}let d=(e=>W(e.subarray(2,34)).replaceAll(`\0`,``))(r),p=c.get(d);if(!p&&o&&(o(d),p=c.get(d)),!n(e,!!p?.receiveWhilePending))return;let m=l.getUint16(34),h=u+m,g=i===pc?r.length-h:l.getFloat64(40),_=i===mc?l.getUint32(36):0,v;if(!d||h>r.length||!Number.isSafeInteger(g)||g<0||i===mc&&(g===0||h!==r.length)){k(e,on(`proposal`));return}try{m&&(v=H(W(r.subarray(u,h))))}catch{k(e,on(`metadata`));return}let y={peerId:e,type:d,format:a,size:g,metadata:v};if(i===pc){let t=r.subarray(h),n=L(y);if(!n)return;let[i,o]=n,s=o?`${d}\0${o[0]}`:d,c=!!(o?o[2]:i.receiveGate);if(i.receiver&&!c&&!f.get(e)?.inlineQueues.has(s)){let n;try{n=vl(t,a,!0)}catch{k(e,sl);return}bl(i,n,e,v);return}if(!i.receiver&&!c&&!f.get(e)?.inlineQueues.has(s)){me(y,t);return}let l={...he(y,o),kind:`inline`,queueKey:s,state:{phase:`pending`,data:t.slice()}};ve(l,!0)&&(de(e,s),_e(l));return}if(f.get(e)?.bulkTransfers.has(_)){k(e,`duplicate action offer`);return}let b=L(y,_);if(!b)return;let x={...he(y,b[1]),kind:`bulk`,transferId:_,chunkSize:s===1?Tc:wc,state:{phase:`closed`}};ve(x)&&I()},clearPeer:be}},Sl=1e4,Cl=(e,t,n=Sl)=>t?.aborted?!1:e.readyState!==`open`||e.bufferedAmount<=(e.bufferedAmountLowThreshold??0)?e.readyState===`open`:new Promise(r=>{let i=!1,a=null,o=new AbortController,s=()=>u(!0),c=()=>u(!1),l=t=>{e[t](`bufferedamountlow`,s),e[t](`close`,c),e[t](`error`,c)},u=e=>{i||(i=!0,l(`removeEventListener`),o.abort(),a=bn(a),r(e))};a=setTimeout(()=>u(!1),n),xn(a),l(`addEventListener`),t?.addEventListener(`abort`,c,{once:!0,signal:o.signal}),e.readyState!==`open`||t?.aborted?u(!1):e.bufferedAmount<=(e.bufferedAmountLowThreshold??0)&&u(!0)}),wl=(e,t=40,n=150,r)=>{if(e.isDead)return r?.(),G;e.setHandlers({connect:G,data:G,stream:G,close:G,error:G});let i=e.channel;if(!i||i.readyState!==`open`)return e.destroy(),r?.(),G;let a=typeof i.addEventListener==`function`,o,s=()=>{switch(o.phase){case`done`:return;case`grace-hold`:bn(o.graceTimer),bn(o.capTimer);break;case`draining`:bn(o.capTimer);break;default:B(o)}o={phase:`done`},a&&(i.removeEventListener(`bufferedamountlow`,c),i.removeEventListener(`close`,s),i.removeEventListener(`error`,s)),e.destroy(),r?.()},c=()=>{o.phase===`draining`&&(i.readyState!==`open`||typeof i.bufferedAmount!=`number`||i.bufferedAmount<=0)&&s()},l=setTimeout(s,Math.max(t,n));if(xn(l),t>0){let e=setTimeout(()=>{o.phase===`grace-hold`&&(o={phase:`draining`,capTimer:o.capTimer},c())},t);xn(e),o={phase:`grace-hold`,graceTimer:e,capTimer:l}}else o={phase:`draining`,capTimer:l};if(a){try{i.bufferedAmountLowThreshold=0}catch{}i.addEventListener(`bufferedamountlow`,c),i.addEventListener(`close`,s),i.addEventListener(`error`,s)}return t<=0&&c(),s},Tl=[`offer`,`answer`,`candidate`],El=131072,eu=64,tu=65536,nu=4096,ru=256,iu=6e4,au=/^[0-9A-Za-z]{20}$/,ou=/^[\w.~:!-]{1,64}$/,su=(e,t,n)=>`${e}|${t}|${n}`,cu=e=>typeof e==`string`&&au.test(e),lu=e=>{if(typeof e==`string`){if(e.length>El)return null;try{let t=H(e);return sr(t)?t:null}catch{return null}}return sr(e)?e:null},uu=(e,t)=>typeof e[t]==`string`&&e[t]?e[t]:void 0,du=e=>!!(e&&typeof e==`object`&&typeof e.signal==`function`&&typeof e.destroy==`function`&&typeof e.setHandlers==`function`),fu=e=>{let t=lu(e);if(!t)return null;let n=typeof e==`string`,r=Tl.some(e=>e in t);return`peerId`in t&&!cu(t.peerId)||(r||t.offerId!==void 0)&&!(e=>((e,t)=>typeof e==`string`&&e.length>0&&e.length<=t&&ou.test(e))(e,eu))(t.offerId)||Tl.some(e=>{if(!(e in t))return!1;let n=t[e];return typeof n!=`string`||n===``||n.length>(e===`candidate`?nu:tu)})||`peer`in t&&(n||t.peer!==void 0&&!du(t.peer))?null:[uu(t,`peerId`)??``,uu(t,`offer`),uu(t,`answer`),uu(t,`candidate`),uu(t,`offerId`),du(t.peer)?t.peer:void 0]},pu=e=>e===`closed`||e===`failed`,mu=e=>{let{connection:t,channel:n}=e;return e.isDead||pu(t.connectionState)||pu(t.iceConnectionState)||n?.readyState===`closing`||n?.readyState===`closed`?`stale`:!n||n.readyState!==`open`?`transient`:`live`},hu=23333,gu=57333,_u=12,vu=7533,yu=23333,bu=e=>!e||e.phase===`exhausted`,xu=e=>e?.phase===`retrying`||e?.phase===`exhausted`,Su=e=>{for(let t=0;t<e.length;t++){let n=e[t];n?.phase===`retrying`&&bn(n.retryTimer),e[t]=void 0}e.length=0},Cu=e=>{for(let t=0;t<e.length;t++){let n=e[t];if(n)switch(n.phase){case`reserved`:e[t]=void 0;break;case`retrying`:bn(n.retryTimer),e[t]={phase:`exhausted`,sendCandidate:n.sendCandidate};break;case`exhausted`:break;default:B(n)}}},wu=(e,t)=>{let n=e.relaySlots[t];n&&(n.phase===`retrying`&&bn(n.retryTimer),e.relaySlots[t]=void 0)},Tu=(e,t)=>{e?.relaySlots[t]?.phase===`reserved`&&(e.relaySlots[t]=void 0)},Eu=(e,t,n)=>(e.outbound.phase===`advertising`||e.outbound.phase===`answered`)&&(!t||e.outbound.peer===t)&&(n===void 0||e.outbound.offerId===n),ed=e=>{switch(e.outbound.phase){case`idle`:return e.relaySlots.some(Boolean);case`allocating`:case`advertising`:case`answered`:return!0;default:return B(e.outbound)}},td=(e,t)=>{let n=0;for(let[r,i]of e)r!==t&&i.connection.phase!==`connected`&&((i.outbound.phase===`allocating`||Eu(i)&&!i.outbound.peer.isDead)&&n++,i.inbound.phase===`answering`&&!i.inbound.peer.isDead&&n++);return n},nd=e=>e.connection.phase===`disconnected`&&e.inbound.phase===`idle`&&!ed(e),rd=e=>{for(let[t,n]of e)nd(n)&&e.delete(t)},id=new WeakMap,ad=e=>{e&&!e.isDead&&e.destroy()},od=e=>{id.delete(e),e.inbound.phase===`answering`&&bn(e.inbound.expiryTimer),e.inbound={phase:`idle`}},sd=(e,t)=>{e.inbound.phase===`answering`&&e.inbound.peer===t&&(od(e),e.connectedPeer!==t&&ad(t))},cd=(e,t)=>{e.inbound.phase===`answering`&&e.inbound.peer!==t&&ad(e.inbound.peer),od(e),e.connection={phase:`connected`,peer:t,unhealthySince:null}},ld=(e,t)=>{e?.connection.phase===`connected`&&e.connection.peer===t&&(e.connection={phase:`disconnected`})},ud=e=>{if(e.connection.phase!==`connected`)return;let{peer:t}=e.connection;e.connection={phase:`disconnected`},ad(t)},dd=e=>{switch(id.delete(e),Su(e.relaySlots),e.outbound.phase){case`idle`:case`allocating`:break;case`advertising`:case`answered`:bn(e.outbound.expiryTimer),e.outbound.peer!==e.connectedPeer&&ad(e.outbound.peer);break;default:B(e.outbound)}e.outbound={phase:`idle`},e.didReportFailure=!1},fd=()=>({outbound:{phase:`idle`},inbound:{phase:`idle`},connection:{phase:`disconnected`},relaySlots:[],didReportFailure:!1,get offerPeer(){return Eu(this)?this.outbound.peer:null},get answeringPeer(){return this.inbound.phase===`answering`?this.inbound.peer:null},get connectedPeer(){return this.connection.phase===`connected`?this.connection.peer:null}}),pd=(e,t)=>{let n=e.get(t);if(n)return n;if(e.size>=ru){let t,n;for(let[r,i]of e){if(nd(i)){t=r;break}n===void 0&&i.connection.phase===`disconnected`&&(n=r)}let r=t??n;if(r!==void 0){let t=e.get(r);t&&(ad(t.answeringPeer),dd(t),od(t)),e.delete(r)}}let r=fd();return e.set(t,r),r},md=e=>{let{appId:t,getRoomId:n,config:r,peerStates:i,getRootTopicPlaintext:a,rootTopicP:o,selfTopicP:s,toPlain:c,toCipher:l,isLeaving:u,onError:d,checkoutOffers:f,claimLeasedOffer:p,reclaimLeasedOffer:m,encryptOffer:h,initPeer:g,connectPeer:_,disconnectPeer:v,announceIntervals:y,announceIntervalMs:b,getSelfIdNow:x,selfIdP:S,onPeerDiscovered:C,shouldConnectPeer:w}=e,T=[],E=ot(512),D=ot(512),O=new Map,k=()=>S,A=e=>pi(wn(a(),e)),j=e=>td(i,e)>=64,M=(e,i)=>{if(u()||e.connection.phase===`connected`||e.didReportFailure)return;e.didReportFailure=!0;let a=(e=>or([...e.turnConfig??[],...e.rtcConfig?.iceServers??[]],/^turns?:/i))(r);d?.({code:`peer-connect-failed`,peerId:i,turnConfigured:a,message:`could not connect to peer ${i} after exchanging SDP; ${a?`verify TURN server URLs and credentials`:`configure TURN via turnConfig or rtcConfig.iceServers`}`,appId:t,roomId:n()})},N=(e,r,i)=>{let a=`${e}:${r}`,o=Date.now(),s=E.get(a);s!==void 0&&o-s<iu||(E.set(a,o),d?.({code:`decrypt-failed`,peerId:e,stage:r,message:`failed to decrypt ${r} (incorrect password or corrupted signal)`,appId:t,roomId:n(),cause:i}))},ee=(e,t)=>{let n=setTimeout(()=>{let n=i.get(e);n&&n.connection.phase!==`connected`&&n.inbound.phase===`answering`&&n.inbound.peer===t&&(n.inbound.didSendAnswer&&M(n,e),sd(n,t),rd(i))},yu);return xn(n),n},te=(e,t,n=gu)=>{let r=setTimeout(()=>{let n=i.get(e);n&&n.connection.phase!==`connected`&&Eu(n,void 0,t)&&(n.outbound.phase===`answered`&&M(n,e),dd(n),rd(i))},n);return xn(r),r},ne=(e,t,n,r)=>{let a=()=>{e.offerPeer===n&&e.connection.phase!==`connected`&&(e.outbound.phase===`answered`&&M(e,t),dd(e)),v(n,t),rd(i)};n.setHandlers({connect:()=>{D.delete(t),_(n,t)},...r?{signal:r}:{},close:a,error:a})},re=(e,t)=>{switch(e.outbound.phase){case`advertising`:return Promise.resolve([e.outbound.peer,e.outbound.offerSdp,e.outbound.offerId]);case`allocating`:return e.outbound.promise;case`answered`:return Promise.resolve(null);case`idle`:break;default:return B(e.outbound)}if(j(t))return Promise.resolve(null);let n=()=>u()||e.outbound.phase!==`allocating`||e.outbound.promise!==r,r=(async()=>{let r=x()??await k(),i;try{i=(await f(1,!1,(e,t)=>h(e,r,t),_u))[0]}catch(e){if(n())return null;throw e}if(!i){if(n())return null;throw z(`failed to allocate offer peer`)}let{peer:a,offer:o}=i,s=i.offerId||fn(_u);if(n())return a.destroy(),null;let c=[],l=te(t,s);return e.didReportFailure=!1,e.outbound={phase:`advertising`,peer:a,offerId:s,offerSdp:o,expiryTimer:l,bufferedCandidates:c},ne(e,t,a,t=>{if(e.connection.phase!==`connected`&&Eu(e,a,s)){e.outbound.bufferedCandidates.push(t);for(let n of e.relaySlots)xu(n)&&n.sendCandidate(t)}}),[a,o,s]})().finally(()=>{e.outbound.phase===`allocating`&&e.outbound.promise===r&&(e.outbound={phase:`idle`})});return e.outbound={phase:`allocating`,promise:r},r},ie=(e,t,n,r)=>{let i=[];Eu(e)?(bn(e.outbound.expiryTimer),e.outbound.peer===n&&e.outbound.offerId===r?(i=e.outbound.bufferedCandidates,Cu(e.relaySlots)):(Su(e.relaySlots),e.connectedPeer!==e.outbound.peer&&ad(e.outbound.peer))):Su(e.relaySlots),e.outbound={phase:`answered`,peer:n,offerId:r,expiryTimer:te(t,r,hu),bufferedCandidates:i}},ae=async(e,t,n,r=0)=>{let a=i.get(t);if(!a||a.connection.phase===`connected`||a.inbound.phase!==`idle`||a.outbound.phase===`answered`){Tu(a,e);return}if(a.relaySlots[e]?.phase!==`reserved`)return;let o,s,c;try{[o,s,c]=await pn([A(t),re(a,t),k()])}catch(t){throw Tu(a,e),rd(i),t}if(!s){Tu(a,e);return}if(u()){dd(a);return}if(a.connection.phase===`connected`||a.inbound.phase!==`idle`||a.outbound.phase!==`advertising`||a.relaySlots[e]?.phase!==`reserved`){Tu(a,e);return}let[d,f,p]=s,m=e=>{!u()&&a.connection.phase!==`connected`&&Eu(a,d,p)&&e.type===`candidate`&&l(e,c,p).then(e=>{!u()&&a.connection.phase!==`connected`&&Eu(a,d,p)&&n(o,V({peerId:c,offerId:p,candidate:e.sdp}))}).catch(G)},h=setTimeout(()=>{if(r>=2||u()||a.connection.phase===`connected`||a.inbound.phase!==`idle`||a.outbound.phase!==`advertising`||a.outbound.peer!==d||a.outbound.offerId!==p){let n=i.get(t);n&&n.connection.phase!==`connected`&&(r>=2&&Eu(n,d,p)?n.relaySlots[e]={phase:`exhausted`,sendCandidate:m}:wu(n,e),rd(i))}else a.relaySlots[e]={phase:`reserved`},ae(e,t,n,r+1).catch(e=>{u()||ht(`signal`,e)})},r===0&&y[e]===void 0?2e3:(y[e]??b)*.9);xn(h),n(o,V({peerId:c,offerId:p,offer:f})),a.relaySlots[e]={phase:`retrying`,retryTimer:h,sendCandidate:m},a.outbound.bufferedCandidates.forEach(m)},oe=async(e,t,n,r,i,a)=>{if(e.inbound.phase!==`answering`||e.inbound.peer.isDead||e.inbound.replay.offer!==r||e.inbound.replay.offerId!==i)return;let{replay:o}=e.inbound,s=o.lastSentAt[t];if(s!==void 0&&Date.now()-s<1e3)return;o.lastSentAt[t]=Date.now();let c=await A(n);if(!u()&&e.connection.phase!==`connected`&&e.inbound.phase===`answering`&&e.inbound.replay===o){let e=e=>{a(c,e)};o.relays[t]=e,o.messages.forEach(e)}},se=(e,t,n)=>{let r=`${e}|${n}|${t}`,i=O.get(r);if(i)return i;let a=c({type:`offer`,sdp:t},e,n).catch(t=>(N(e,`offer`,t),null)).finally(()=>{O.delete(r)});return O.set(r,a),a},P=async(e,t,n,a,o)=>{if(!a)return;let s=x()??await k();if(w&&!w(t,`inbound`))return;let c=i.get(t);if(c&&(c.inbound.phase===`answering`||c.outbound.phase===`answered`))return oe(c,e,t,n,a,o);if(c&&ed(c)&&s<t||j(t))return;let d=await se(t,n,a);if(!d||u())return;let f=pd(i,t);if(f.connection.phase===`connected`)return;if(f.inbound.phase===`answering`||f.outbound.phase===`answered`)return oe(f,e,t,n,a,o);if(ed(f)){if(s<t)return;dd(f)}if(j(t)){rd(i);return}let p=g(!1,r),m={offer:n,offerId:a,messages:[],lastSentAt:[],relays:[]};m.lastSentAt[e]=Date.now();let h=ee(t,p),y=[];f.didReportFailure=!1,f.inbound={phase:`answering`,peer:p,offerId:a,expiryTimer:h,didSendAnswer:!1,replay:m};let b=e=>!u()&&e.inbound.phase===`answering`&&e.inbound.peer===p&&!p.isDead,S=()=>{f.inbound.phase===`answering`&&f.inbound.peer===p&&f.connection.phase!==`connected`&&f.inbound.didSendAnswer&&M(f,t),sd(f,p),v(p,t),rd(i)};if(p.setHandlers({connect:()=>{D.delete(t),_(p,t)},close:S,error:S}),p.isDead){sd(f,p),rd(i);return}let C=await A(t);if(!b(f)||f.inbound.replay!==m)return;m.relays[e]=e=>{o(C,e)};let T=Promise.resolve(),E=e=>{T=T.then(async()=>{let t=await l(e,s,a);if(!b(f))return;let n=e.type===`answer`,r=V({peerId:s,offerId:a,...n?{answer:t.sdp}:{candidate:t.sdp}}),i=Date.now();if(m.messages.push(r),m.relays.forEach((e,t)=>{e&&(m.lastSentAt[t]=i,e(r))}),n&&y){f.inbound.didSendAnswer=!0;let e=y;y=null,e.forEach(E)}}).catch(G)};p.setHandlers({signal:e=>{!b(f)||e.type!==`answer`&&e.type!==`candidate`||(e.type===`candidate`&&y?y.push(e):E(e))}}),await p.signal(d)},F=async(e,t,n,r)=>{if(!n)return;let a=i.get(e),o;if(!r&&!a?.offerPeer&&!a?.answeringPeer)return;try{o=await c({type:yn,sdp:t},e,n)}catch{return}let s=i.get(e),l=r&&!r.isDead?r:s&&Eu(s,void 0,n)?s.outbound.peer:s?.inbound.phase===`answering`&&s.inbound.offerId===n?s.inbound.peer:null;l&&!l.isDead&&l.signal(o)},ce=async(e,t,n,r)=>{if(!n)return;if(w&&!w(e,r?`outbound`:`inbound`)){if(r)m(r),ad(r);else{let t=i.get(e);t&&Eu(t,void 0,n)&&dd(t)}return}let a=x()??await k(),o;try{o=await c({type:`answer`,sdp:t},e,n)}catch(t){r&&(m(r),ad(r)),N(e,`answer`,t);return}if(r){if(!p(r)||r.isDead){ad(r);return}let t=pd(i,e);if(t.connection.phase===`connected`||t.outbound.phase===`answered`||t.inbound.phase===`answering`&&!t.inbound.peer.isDead&&a>e){r.destroy();return}t.inbound.phase===`answering`&&sd(t,t.inbound.peer),dd(t),ie(t,e,r,n),ne(t,e,r),r.signal(o);return}let s=i.get(e);if(!s||s.outbound.phase!==`advertising`||s.outbound.offerId!==n||s.outbound.peer.isDead)return;let l=s.outbound.peer;ie(s,e,l,n),l.signal(o)},le=(e,t,n,r)=>A(e).then(e=>{!u()&&n.connection.phase!==`connected`&&n.inbound.phase===`idle`&&n.outbound.phase!==`answered`&&r(e,V({peerId:t}))});return{handleMessage:e=>async(t,n,r)=>{try{if(u())return;T[e]=r;let a=fu(n);if(!a)return;let[c,l,d,f,p,m]=a,h=x();if(!c||h&&c===h)return;let[g,_,v]=await pn([o,s,k()]);if(c===v||u()||t!==g&&t!==_)return;C?.(c,e,r);let y=i.get(c);if(y?.connection.phase===`connected`){let e=mu(y.connection.peer);if(e===`live`){y.connection.unhealthySince=null;return}if(e===`stale`)ud(y);else{let e=Date.now();if(e-(y.connection.unhealthySince??=e)<vu)return;ud(y)}}if(!l&&!d&&!f){if(w&&!w(c,`outbound`)||!i.has(c)&&j(c))return;let t=pd(i,c);if(t.inbound.phase!==`idle`||t.connection.phase===`connected`||t.outbound.phase===`answered`)return;if(v>=c&&!t.offerPeer){let n=id.get(t);n||(n=[],id.set(t,n));let i=n[e];if(i!==void 0&&Date.now()-i<1e3)return;n[e]=Date.now(),await le(c,v,t,r);return}bu(t.relaySlots[e])&&(t.relaySlots[e]={phase:`reserved`},await ae(e,c,r));return}if(l){await P(e,c,l,p,r);return}if(f){await F(c,f,p,m);return}d&&await ce(c,d,p,m)}catch(e){u()||ht(`signal`,e)}},dialPeer:e=>{cu(e)&&k().then(t=>{if(u()||!e||e===t||w&&!w(e,`outbound`)||!i.has(e)&&j(e))return;let n=pd(i,e);if(n.connection.phase===`connected`||n.inbound.phase!==`idle`||n.outbound.phase!==`idle`||!T.some(Boolean))return;let r=Date.now(),a=D.get(e);if(a&&r<a[1])return;let o=(a?.[0]??0)+1;D.set(e,[o,r+Math.min(6e4,2e3*2**(o-1))]),T.forEach((r,i)=>{r&&(t<e?n.outbound.phase!==`answered`&&bu(n.relaySlots[i])&&(n.relaySlots[i]={phase:`reserved`},ae(i,e,r).catch(e=>{u()||ht(`signal`,e)})):le(e,t,n,r).catch(G))})}).catch(e=>{u()||ht(`signal`,e)})}}},hd=18e4,gd=20,_d=z(`room left while preparing offer`),vd=e=>{let t=new WeakMap,n=new Set,r=!1,i=e=>{let r=t.get(e);r?.phase===`leased`&&bn(r.timer),n.delete(e),t.set(e,{phase:`closed`}),e.destroy()},a=e=>{if(r||e.isDead)return!1;let i=t.get(e);if(!i)return!0;switch(i.phase){case`leased`:return bn(i.timer),n.delete(e),t.set(e,{phase:`claimed`}),!0;case`claimed`:return!0;case`closed`:return!1;default:return B(i)}},o=e=>{t.get(e)?.phase===`leased`&&i(e)},s=(s,c,l,u=gd)=>{let d=async(s=!1)=>{if(r)throw _d;let f=e(),p=fn(u);try{let e=await l(f,p);if(r)throw _d;if(c){let r=setTimeout(()=>{t.get(f)?.phase===`leased`&&i(f)},hd);return xn(r),t.set(f,{phase:`leased`,timer:r}),n.add(f),{peer:f,offer:e,offerId:p,claim:()=>{a(f)},reclaim:()=>o(f)}}return{peer:f,offer:e,offerId:p}}catch(e){if(f.destroy(),!s&&!r)return d(!0);throw e}};return pn(un(s,()=>d()))};return{checkout:s,getOffers:(e,t)=>s(e,!0,t),claimLeased:a,reclaimLeased:o,destroy:()=>{if(!r){r=!0;for(let e of Array.from(n))i(e)}}}},yd=15e3,bd=150,xd=5e3,Sd=`icecandidate`,Cd=`icegatheringstatechange`,wd=`iceconnectionstatechange`,Td=`offer`,Ed=`answer`,ef=/out of range/i,tf=128,nf=8192,rf=(e,t)=>{let{trickleIce:n,rtcConfig:r,rtcPolyfill:i,turnConfig:a}=t,o=[...r?.iceServers??af,...a??[]],s=new(i??RTCPeerConnection)({...r,iceServers:o}),c,l,u,d=new Set,f=n!==!1,p=[],m=null,h=new WeakMap,g=(e,t)=>{let n=h.get(e);n||(n=new Set,h.set(e,n)),n.add(t)},_={phase:`open`},v={phase:`idle`},y=0,b={phase:`unbound-idle`},x,S=[],C,w=[],T=null,E,D=null,O=e?new Promise(e=>{D=e}):void 0,k=e=>{if(D){let t=D;D=null,E=e,t(e)}},A=()=>{_.phase===`disconnected-grace`&&(bn(_.timer),_={phase:`open`})},j=()=>{_.phase!==`closed`&&(_.phase===`disconnected-grace`&&bn(_.timer),_={phase:`closed`},y+=1,v={phase:`idle`},k(),b.phase===`unbound-buffering`&&(bn(b.deadlineTimer),b.queue.length=0),b={phase:`closed`},x=void 0,S.length=0,C=void 0,w.length=0,p.length=0,d.forEach(e=>e()),l?.())},M=()=>(_.phase!==`closed`&&s.connectionState===`closed`&&j(),_.phase===`closed`),N=e=>{if(!M()){if(e.type===Td){let t=D!==null;if(k(e),t&&!x&&!s.remoteDescription)return}x?x(e):S.push(e)}},ee=e=>{if(!M()){if(x){let t=x;x=n=>{t(n),e(n)}}else{x=e;for(let e of S.splice(0)){if(M()||!x)break;x(e)}}}},te=e=>({type:e.localDescription?.type??Td,sdp:e.localDescription?.sdp??``}),ne=()=>s.remoteDescription?.sdp?.match(/a=ice-ufrag:(\S+)/)?.[1]??null,re=e=>{if(!s.remoteDescription)return!1;let t=(s.remoteDescription.sdp?.match(/^m=/gm)??[]).length;if(typeof e.sdpMLineIndex==`number`&&t>0&&e.sdpMLineIndex>=t)return!1;let n=ne();return!(n&&e.usernameFragment&&e.usernameFragment!==n)},ie=async e=>{try{return await s.addIceCandidate(e),!0}catch(t){if(t instanceof Error&&ef.test(t.message)&&typeof e.sdpMLineIndex==`number`)return!1;throw t}},ae=e=>{M()||(p.length>=tf&&p.shift(),p.push(e))},oe=async()=>{if(M()||!s.remoteDescription||m&&(await m,M()||!s.remoteDescription)||!p.length)return;let e=(async()=>{let e=[];try{for(;!M()&&s.remoteDescription&&p.length>0;){let t=ne();for(let n of p.splice(0)){if(M())return;t&&n.usernameFragment&&n.usernameFragment!==t||re(n)&&await ie(n)||e.push(n)}}}finally{if(!M()&&e.length>0){let t=p.splice(0);for(let n of[...e,...t])ae(n)}m=null}})();m=e,await e},se=async e=>{m||!re(e)?ae(e):await ie(e)||ae(e)},P=e=>{e.binaryType=`arraybuffer`,e.bufferedAmountLowThreshold=65535;let t=()=>{mt(`excessive pre-handler data; disconnecting peer`),e.close(),s.close(),j()};e.onmessage=n=>{if(T!==e||b.phase===`closed`)return;let r=n.data,i=b.phase===`bound`?lc:uc;if(!(r instanceof ArrayBuffer)&&!ArrayBuffer.isView(r)||r.byteLength>i)t();else switch(b.phase){case`bound`:b.handler(r);break;case`unbound-idle`:{let e=setTimeout(t,dc);xn(e),b={phase:`unbound-buffering`,queue:[r],deadlineTimer:e};break}case`unbound-buffering`:if(b.queue.length>=64){t();return}b.queue.push(r);break;default:B(b)}},e.onopen=()=>{T===e&&!M()&&c?.()},e.onclose=()=>{T===e&&j()},e.onerror=({error:t})=>{T!==e||M()||t?.errorDetail===`sctp-failure`&&(t.sctpCauseCode===12||/^User-Initiated Abort\b/.test(t.message))||u?.(Cn(t,`data channel error`))}},F=or(o,/^turns?:/i),ce=!F&&or(o,/^stuns?:/i),le=F?/\btyp relay\b/:ce?/\btyp (?:srflx|relay|prflx)\b/:/\btyp (?:host|srflx|relay|prflx)\b/,ue=async e=>(await new Promise(t=>{let n=!1,r=null,i=()=>{n||(n=!0,bn(c),bn(r),e.removeEventListener(Cd,o),e.removeEventListener(Sd,s),d.delete(i),t())},a=(t=``)=>{if(n)return;let a=`${e.localDescription?.sdp??``}
${t}`;le.test(a)&&(bn(r),r=setTimeout(i,bd),xn(r))},o=()=>{e.iceGatheringState===`complete`||M()?i():a()},s=e=>{let{candidate:t}=e;t?a(t.candidate):i()},c=setTimeout(i,yd);xn(c),d.add(i),e.addEventListener(Cd,o),e.addEventListener(Sd,s),o()}),te(e)),de=()=>f?te(s):ue(s),I=async e=>{let t=await de();if(!(M()||e!==void 0&&y!==e))return N(t),t};e?(T=s.createDataChannel(`data`),P(T)):s.ondatachannel=({channel:e})=>{T&&T!==e&&(T.onopen=T.onclose=T.onmessage=T.onerror=null,T.close()),T=e,P(e)};let fe=async()=>{if(M()||v.phase!==`idle`||s.signalingState!==`stable`){M()&&k();return}let e=++y;v={phase:`making-offer`,gen:e};try{return await s.setLocalDescription(),M()||y!==e?void 0:await I(e)}catch(t){if(y!==e)return;k(),u?.(Cn(t,`failed to create local offer`))}finally{v.phase===`making-offer`&&v.gen===e&&(v={phase:`idle`})}};s.onnegotiationneeded=()=>{fe()},s.onicecandidate=({candidate:e})=>{if(!f||!e||M())return;let t=typeof e.toJSON==`function`?e.toJSON():{candidate:e.candidate,sdpMid:e.sdpMid,sdpMLineIndex:e.sdpMLineIndex,usernameFragment:e.usernameFragment};N({type:yn,sdp:JSON.stringify(t)})};let pe=()=>s.connectionState===`disconnected`||s.iceConnectionState===`disconnected`,me=()=>{if(_.phase===`closed`)return;let e=s.connectionState,t=s.iceConnectionState;if(e===`failed`||e===`closed`||t===`failed`||t===`closed`)j();else if(e===`connected`||e===`connecting`||t===`connected`||t===`completed`||t===`checking`)A();else if(pe()&&_.phase===`open`){let e=setTimeout(()=>{_.phase===`disconnected-grace`&&(_={phase:`open`},pe()&&j())},xd);xn(e),_={phase:`disconnected-grace`,timer:e}}};return s.onconnectionstatechange=me,s.addEventListener(wd,me),s.ontrack=e=>{let t=e.streams[0];t&&!M()&&(C?C(t):w.push(t))},e&&queueMicrotask(()=>{!M()&&v.phase===`idle`&&s.signalingState===`stable`&&!s.localDescription&&s.onnegotiationneeded?.(new Event(`negotiationneeded`))}),{connection:s,get channel(){return T},get isDead(){return M()},getOffer:async()=>{if(e)return D===null?E&&!s.remoteDescription?E:s.localDescription?.type===Td?de():E:O},async signal(t){if(!M()){if(t.type===`candidate`){if(t.sdp.length>nf)return;try{let e=JSON.parse(t.sdp);e&&typeof e==`object`&&await se(e)}catch(e){u?.(Cn(e,`failed to parse remote candidate`))}}else if(T?.readyState!==`open`||t.sdp?.includes(`a=rtpmap`))try{let n={...t};if(t.type===Td){let t=v.phase===`making-offer`||s.signalingState!==`stable`&&v.phase!==`applying-remote-answer`;return t&&e?void 0:(y+=1,v.phase===`making-offer`&&(v={phase:`idle`}),t&&s.signalingState!==`stable`?await pn([s.setLocalDescription({type:`rollback`}),s.setRemoteDescription(n)]):await s.setRemoteDescription(n),await oe(),await s.setLocalDescription(),await I())}if(t.type===Ed){v={phase:`applying-remote-answer`};try{await s.setRemoteDescription(n),await oe()}finally{v.phase===`applying-remote-answer`&&(v={phase:`idle`})}}}catch(e){M()||u?.(Cn(e,`failed to apply remote signal`))}}},sendData:e=>{if(M()||!T||T.readyState===`closing`||T.readyState===`closed`)throw z(_t);T.send(e)},destroy:()=>{A(),k(),T?.close(),s.connectionState!==`closed`&&s.close(),j()},setHandlers:e=>{if(`connect`in e&&(c=e.connect),`close`in e&&(l=e.close),`error`in e&&(u=e.error),`data`in e&&b.phase!==`closed`){let t=e.data;if(t){let e=[];b.phase===`unbound-buffering`&&(bn(b.deadlineTimer),e=b.queue.splice(0)),b={phase:`bound`,handler:t};for(let t of e){if(b.phase!==`bound`)break;b.handler(t)}}else b.phase===`unbound-buffering`&&bn(b.deadlineTimer),b={phase:`unbound-idle`}}if(e.signal&&ee(e.signal),`stream`in e&&!M()&&(C=e.stream))for(let e of w.splice(0)){if(M()||!C)break;C(e)}},addStream:e=>{e.getTracks().forEach(t=>{let n=s.addTrack(t,e);n&&g(e,n)})},removeStream:e=>{let t=h.get(e);if(t){h.delete(e),t.forEach(e=>s.removeTrack(e));return}let n=e.getTracks();s.getSenders().forEach(e=>{e.track&&n.includes(e.track)&&s.removeTrack(e)})},addTrack:(e,t)=>{let n=s.addTrack(e,t);n&&t&&g(t,n)},removeTrack:(e,t)=>{let n=s.getSenders().find(t=>t.track===e);n&&(t&&h.get(t)?.delete(n),s.removeTrack(n))},replaceTrack:(e,t)=>{let n=s.getSenders().find(t=>t.track===e);if(n)return n.replaceTrack(t)}}},af=[...un(3,(e,t)=>`stun:stun${t||``}.l.google.com:19302`),`stun:stun.cloudflare.com:3478`].map(e=>({urls:e})),of=64,sf=`request failed`,cf=e=>sr(e)&&typeof e.r==`string`?e:null,lf=e=>{let t=cf(e);return t?[t.r,Object.hasOwn(t,`m`)?t.m:void 0]:null},uf=e=>{let t=cf(e);return t?[t.r,typeof t.e==`string`?t.e:void 0]:null},df=(e,t)=>t===void 0?e:{...e,metadata:t},ff=e=>{if(sr(e)&&ft in e){let t=e[ft];return[dr(t)?t:void 0,Object.hasOwn(e,`m`)?e.m:void 0]}return[void 0,e]},pf=e=>{if(e===void 0)return[];let t=[e].flat().filter(Boolean);if(t.length===0)throw z(`action roles must contain at least one non-empty role name`);return[...new Set(t)].sort()},mf=e=>{let t=e.getTransport,n=t=>e.getPeerUserId?e.getPeerUserId(t):t,r=t=>e.getPeerRoles?[...e.getPeerRoles(t)]:[],i=e=>!!t(e,!1)?.isOpen,a=Object.create(null),o=new Map,s=new Map,c=new Map,{makeWireAction:l,handleData:u,clearPeer:d}=xl({resolveTransport:t,getPeerIds:e.getPeerIds,canReceiveFromPeer:e.canReceiveFromPeer,onPeerError:e.onPeerError,...e.broadcastInline?{broadcastInline:e.broadcastInline}:{},...e.onUnknownType?{onUnknownType:e.onUnknownType}:{},...e.maxReceiveBytes===void 0?{}:{maxReceiveBytes:e.maxReceiveBytes}}),f=(e,t)=>e?(r,i)=>{let a=e(r,df({peerId:i,userId:n(i)},t));a&&typeof a.then==`function`&&Promise.resolve(a).catch(e=>ht(`progress handler`,e))}:void 0,p=(t,r={})=>{let i=t.startsWith(`@_`)?t:`@_${t}`,a=!!r.sendToPending,s=l(i,r),c=o.get(i);if(c)return c;let[u,d,,p]=lt(`progress handler`),[m,h]=lt(`internal action handler`,e=>{s.onMessage(e?(e,t,r)=>{h(e,df({peerId:t,userId:n(t)},r))}:null)}),[g,_]=ut(`onReceive`,e=>{s.onReceive(e?t=>e(df({peerId:t.peerId,userId:n(t.peerId),byteLength:t.byteLength,signal:t.signal},t.metadata)):null)});s.onProgress((e,t,r)=>{p()&&d(e,df({peerId:t,userId:n(t)},r))});let v=dt({send:(t,n={})=>s.send(t,e.resolveSendTarget?e.resolveSendTarget(n.target,a):n.target,n.metadata,f(n.onProgress,n.metadata),n.signal),onMessage:(e,t)=>m(e,t),onReceiveProgress:(e,t)=>u(e,t),onReceive:(e,t)=>g(e??_(),t)},[`onMessage`,`onReceive`,`onReceiveProgress`]);return o.set(i,v),v},m=e=>{let t=e.state;switch(t.phase){case`done`:return!1;case`preparing`:return e.state={phase:`done`},s.delete(e.requestId),t.controller.abort(),!0;case`active`:return e.state={phase:`done`},bn(t.timer),s.delete(e.requestId),t.controller.abort(),!0;default:return B(t)}},h=e=>e.state.phase===`done`,g=(e,t)=>{if(e.state.phase!==`preparing`)return!1;let n=null;return t!==void 0&&(n=setTimeout(()=>{e.state.phase===`active`&&e.reject(fl(`timeout`,`request timed out`))},t),xn(n)),e.state={phase:`active`,controller:e.state.controller,timer:n},!0},_=(e,t)=>{d(e);let n=c.get(e);n&&(c.delete(e),n.forEach(e=>e.abort()));let r=fl(`disconnected`,Sn(t,_t));for(let t of Array.from(s.values()))if(t.peerId===e)switch(t.state.phase){case`preparing`:case`active`:t.reject(r);break;case`done`:break;default:B(t.state)}},v=(e,t)=>{let n=uf(t),r=n?s.get(n[0]):void 0;return n&&r&&r.state.phase===`active`&&r.peerId===e?[n,r]:null},y=l(`@_response`,{receiveScope:(e,t)=>{let i=v(e,t);if(!i)return null;let[a,o]=i;if(o.state.phase!==`active`)return null;let s=a[1]===void 0?o.getReceive():null;return[a[0],o.state.controller.signal,s?e=>s({byteLength:e.byteLength,peerId:e.peerId,userId:n(e.peerId),kind:`response`,signal:e.signal,roles:r(e.peerId)}):null,e=>{o.reject(fl(`rejected`,e))}]}});y.onProgress((e,t,r)=>{let i=v(t,r);i&&i[0][1]===void 0&&i[1].emitReceiveProgress(e,{peerId:t,userId:n(t)})}),y.onMessage((e,t,n)=>{let r=v(t,n);if(!r)return;let[i,a]=r;i[1]===void 0?a.resolve(e):a.reject(fl(`rejected`,i[1]))});let b=(t,o,u)=>{if(!u&&t.startsWith(`@_`))throw z(`action namespace "${t}" is reserved for internal protocol use`);if(o&&(`onMessage`in o||`onRequest`in o||`onReceive`in o||`onReceiveProgress`in o))throw z(`makeAction config does not accept event handlers; subscribe via action.on*(fn)`);let d=o?.kind??`message`,p=pf(o?.roles),_=p.length>0,v=a[t];if(v){if(v.kind!==d||v.internal!==u||!((e,t)=>e.length===t.length&&e.every((e,n)=>e===t[n]))(v.requiredRoles,p))throw an(t);return v.action}_&&e.registerActionAuthority?.(t,p);let b=l(t),[x,S,C,w]=lt(`progress handler`),T=e=>ff(d===`request`?lf(e)?.[1]:e),E=t=>(e.resolveRequestTarget?e.resolveRequestTarget(t,!1):t)??t,D=(e,t)=>df({peerId:e,userId:n(e),roles:r(e)},t),O=(e,t)=>({...D(e.peerId,t),byteLength:e.byteLength,signal:e.signal,kind:d}),k=()=>{!j()&&!_?b.onReceive(null):b.onReceive(t=>{let[n,r]=T(t.metadata);if(!_){let e=j();return!e||e(O(t,r))}if(!e.authorizePeerAction)return!1;let i=e.authorizePeerAction(t.peerId,p,n),a=e=>{if(!e)return!1;let n=j();return!n||n(O(t,r))};return typeof i==`boolean`?a(i):i.then(a,()=>!1)})},[A,j,M]=ut(`onReceive`,()=>k());k(),b.onProgress((e,t,r)=>{if(w()){let[,i]=T(r);S(e,df({peerId:t,userId:n(t)},i))}});let N=async n=>{if(!_)return n;if(!e.getLocalActionCert)throw z(`${Et} for action "${t}": requires [${p.join(`, `)}]`);return((e,t)=>e?{[ft]:e,...t===void 0?{}:{m:t}}:t)(await e.getLocalActionCert(p,t),n)};if(d===`message`){let n=(t,n,r)=>{if(_&&(!e.authorizePeerAction||e.authorizePeerAction(n,p)!==!0))return;let[,a]=ff(r);i(t,D(n,a))},[r,i,o]=lt(`action handler`,e=>b.onMessage(e?n:null)),s=dt({send:async(t,n={})=>{pl(n.signal);let r=_?await N(n.metadata):n.metadata;await b.send(t,e.resolveSendTarget?e.resolveSendTarget(n.target,!1):n.target,r,f(n.onProgress,n.metadata),n.signal)},onMessage:(e,t)=>r(e,t),onReceive:(e,t)=>A(e,t),onReceiveProgress:(e,t)=>x(e,t)},[`onMessage`,`onReceive`,`onReceiveProgress`]);return a[t]={kind:d,requiredRoles:p,action:s,internal:u,clear:()=>{o(),M(),C()}},s}b.onReject((e,t,n)=>{let r=lf(t);r&&y.send(null,e,{r:r[0],e:n}).catch(G)});let ee=(t,n,r)=>{let i=lf(r);if(!i)return;let a=i[0],o=c.get(n);if((o?.size??0)>=of){y.send(null,n,{r:a,e:`too many concurrent requests`}).catch(G);return}let s=new AbortController;o||(o=new Set,c.set(n,o)),o.add(s),(async()=>{if(_&&(!e.authorizePeerAction||await e.authorizePeerAction(n,p)!==!0))throw z(`${Et} for request`);let r=ne();if(!r)throw z(`no active request handler`);let[,a]=ff(i[1]),o=await r(t,{...D(n,a),signal:s.signal});if(o===void 0)throw z(`request handler returned undefined`);return o})().then(e=>s.signal.aborted?void 0:y.send(e,n,{r:a},void 0,s.signal),e=>s.signal.aborted?void 0:y.send(null,n,{r:a,e:Sn(e,sf).slice(0,512)},void 0,s.signal)).catch(G).finally(()=>{let e=c.get(n);e?.delete(s),e&&!e.size&&c.delete(n),s.abort()})},[te,ne,re]=ut(`onRequest`,e=>b.onMessage(e?ee:null)),ie=async(e,t,n,r)=>{let{metadata:a,onProgress:o,signal:c,timeoutMs:l}=r;if(pl(c),!i(t))throw fl(`disconnected`,sn(n));let u=crypto.randomUUID(),d=new AbortController,{promise:p,resolve:v,reject:y}=Promise.withResolvers();p.catch(G);let x={requestId:u,peerId:t,state:{phase:`preparing`,controller:d},getReceive:j,emitReceiveProgress:S,resolve:e=>{m(x)&&v(e)},reject:e=>{m(x)&&y(e)}};if(s.set(u,x),c){let e=()=>{x.reject(fl(`aborted`,Tt))};c.aborted?e():c.addEventListener(`abort`,e,{once:!0,signal:d.signal})}if(h(x))return await p;let C=a;if(_){try{C=await N(a)}catch(e){return x.reject(Cn(e,sf)),await p}if(h(x))return await p;if(!i(t))return x.reject(fl(`disconnected`,sn(n))),await p}if(!g(x,l))return await p;try{let n=c?AbortSignal.any([d.signal,c]):d.signal;return b.send(e,t,C===void 0?{r:u}:{r:u,m:C},f(o,a),n).catch(e=>{x.reject(Cn(e,sf))}),await p}finally{x.reject(fl(`aborted`,Tt))}},ae=dt({request:(e,t)=>{let{target:n,...r}=t;return ie(e,E(n),n,r)},requestMany:async(e,t)=>{let{targets:r,onResult:i,...a}=t;return pl(a.signal),pn(r.map(async t=>{let r=E(t),o={peerId:r,userId:n(r)||t},s;try{s={...o,status:`fulfilled`,value:await ie(e,r,t,a)}}catch(e){let t=Cn(e,sf);if(t.kind===`aborted`||!t.kind)throw t;s=t.kind===`timeout`||t.kind===`disconnected`?{...o,status:t.kind}:{...o,status:`rejected`,error:t}}return i?.(s),s}))},onRequest:(e,t)=>te(e,t),onReceive:(e,t)=>A(e,t),onReceiveProgress:(e,t)=>x(e,t)},[`onRequest`,`onReceive`,`onReceiveProgress`]);return a[t]={kind:d,requiredRoles:p,action:ae,internal:u,clear:()=>{re(),M(),C()}},ae};return{makeAction:((e,t)=>b(e,t,!1)),makeInternalAction:p,makeInternalRequestAction:e=>{let t=e.startsWith(`@_`)?e:`@_${e}`;return b(t,{kind:`request`},!0)},handleData:u,clearPeer:_,clearListeners:()=>{vn(a).forEach(e=>{e.internal||e.clear()})}}},hf=z(`peer identity verification failed`),gf=z(`peer disconnected during handshake`),_f=1e4,vf=16,yf=`__${ye}_id`,bf=L(`id-hs`,2),xf=e=>{if(!e||typeof e!=`string`)return[];let t=e.matchAll(/^a=fingerprint:([^\r\n]+)$/gm),n=new Set;for(let e of t){let t=e[1]?.trim().toLowerCase();t&&n.add(t)}return[...n].sort()},Sf=async(e,t,n,r,i=[])=>{if(!e||typeof e!=`object`||e[yf]!==t||typeof e.n!=`string`||e.n.length<16||!Array.isArray(e.dtls)||!cr(e.uid)||typeof e.pk!=`string`||typeof e.uk!=`string`||t===2&&(typeof e.ps!=`string`||typeof e.us!=`string`))throw hf;let a=e.dtls.filter(e=>typeof e==`string`);if(r.length>0&&r.join(`,`)!==a.join(`,`)||i.length>0&&a.length===0)throw z(`DTLS fingerprint mismatch`);let o=ma(e.pk),s=ma(e.uk);if(!o||!s)throw hf;let[c,l]=await pn([!!(n&&typeof n==`string`)&&Ta(n,o,`peerId`),Ea(e.uid,s)]);if(!c||!l)throw hf;return[e.n,a,e.uid,o,s,typeof e.ps==`string`?e.ps:void 0,typeof e.us==`string`?e.us:void 0]},Cf=async(e,t,n,r,i)=>{let[a,o]=await pn([Ca(et(t),e,r),Ca(et(n),e,i)]);if(!a||!o)throw hf},wf=e=>{let{endpointIdentityP:t,appId:n,roomId:r,getUserIdentity:i,onVerified:a}=e,o=async(e,n)=>{let[r,i]=await pn([(await t).sign(e),n.sign(e)]);return{ps:Ee(r),us:Ee(new Uint8Array(i))}},s=(e,t,r,i,a,o,s,c,l)=>xe(V([bf,n,e,t,r,i,a,o,s,c,l]));return{run:async(n,c,l,u,d)=>{let[f,p,m]=await pn([r,i(),t]),h=m.peerId,g=d??e.getPeerHandle?.(n),_=xf(g?.connection?.localDescription?.sdp),v=xf(g?.connection?.remoteDescription?.sdp);if(g?.connection&&(!_.length||!v.length))throw z(`DTLS fingerprint missing`);let y=(e,t,n)=>c({[yf]:e,n:t,dtls:_,uid:p.userId,pk:pa(m.signPubJwk),uk:pa(p.signPubJwk),...n}),b=(e,t)=>Sf(e,t,n,v,_),x=e=>v.length>0?v:e,S=(e,t,n)=>({userId:e,peerPubKey:t,userPubKey:n});if(u){let e=crypto.randomUUID();await y(1,e);let{data:t}=await l(),[r,i,u,d,m,v,C]=await b(t,2),w=s(f,h,n,e,r,_,x(i),p.userId,u);await Cf(w,v,C,d,m);let T=await o(w,p),E=()=>c({[yf]:3,...T}),D=S(u,d,m);try{a?.(n,D,g)}catch(e){throw e===bt&&await E(),e}return await E(),D}let{data:C}=await l(),[w,T,E,D,O]=await b(C,1),k=crypto.randomUUID(),A=s(f,n,h,w,k,x(T),_,E,p.userId);await y(2,k,await o(A,p));let{data:j}=await l();if(!j||typeof j!=`object`)throw hf;let M=j;if(M[yf]!==3||typeof M.ps!=`string`||typeof M.us!=`string`)throw hf;await Cf(A,M.ps,M.us,D,O);let N=S(E,D,O);return a?.(n,N,g),N}}},Tf=(e,t)=>{e.messages.length=0;for(let[,n]of e.waiters.splice(0))n(t)},Ef=e=>{`timer`in e&&bn(e.timer)},ep=e=>{let{selfIdP:t,onPeerHandshake:n,onHandshakeError:r,deferResponderReady:i,sendHandshakeData:a,sendHandshakeReady:o,onLocalHandshakePassed:s,acquireAdmissionSlot:c,beforeSendHandshakeReady:l,onActivate:u,onFailure:d}=e,f=new Map,p=(e,t)=>{let n=f.get(e);if(!(!n||n.phase===`active`||t&&n.peer!==t))return n},m=(e,t)=>{Ef(t),f.set(e,{phase:`active`,peer:t.peer}),u(e,t.peer)},h=(e,t,n)=>{let i=f.get(e);i&&i.peer===t&&(Ef(i),r?.(e,n),d(e,t,n))},g=(e,t,n,r)=>{if(!c(e,t))return;let i=p(e,t);if(!i)return;let a=r||i.phase===`awaiting-remote-ready`||`remoteReady`in i&&i.remoteReady;f.set(e,{phase:`preparing-ready`,peer:t,timer:n,remoteReady:a});let s=n=>{let r=f.get(e);if(!r||r.phase!==`preparing-ready`||r.peer!==t)return;let i=r.remoteReady;i?(Ef(r),f.set(e,{phase:`active`,peer:t})):f.set(e,{phase:`awaiting-peer-ready`,peer:t,timer:r.timer}),o(n||``,e).catch(n=>h(e,t,z(`handshake ready send failed: ${Sn(n,`send failed`)}`))),i&&u(e,t)},d;try{d=l(e,t)}catch{d=void 0}d?d.then(s,()=>s()):s()},_=(e,t)=>{let n=f.get(e);n&&(Ef(n),`queue`in n&&Tf(n.queue,t),f.delete(e))};return{addPeer:(e,t)=>{f.has(e)&&_(e,gf),f.set(e,{phase:`added`,peer:t,queue:{messages:[],waiters:[]},remoteReady:!1})},clearPeer:_,canReceiveFromPeer:(e,t)=>{let n=f.get(e);return!(!n||n.phase!==`active`&&!t)},start:(e,r)=>{let o=f.get(e);if(!o||o.phase!==`added`||o.peer!==r)return;let c=setTimeout(()=>h(e,r,z(`handshake timed out after ${_f}ms`)),_f);xn(c),f.set(e,{phase:`running-steps`,peer:r,timer:c,role:`resolving`,queue:o.queue,remoteReady:o.remoteReady});let l=async(t,n)=>{if(f.get(e)?.peer!==r)throw gf;await a(t,e,n)},u=()=>new Promise((t,n)=>{let i=f.get(e);if(!i||i.peer!==r||i.phase!==`running-steps`){n(gf);return}let a=i.queue.messages.shift();a?t(a):i.queue.waiters.push([t,n])});t.then(t=>{let i=t<e,a=f.get(e);return a?.phase===`running-steps`&&a.peer===r&&f.set(e,{...a,role:i?`initiator`:`responder`}),n(e,l,u,i,r)}).then(()=>{let t=f.get(e);if(!t||t.phase!==`running-steps`||t.peer!==r||(Tf(t.queue,gf),!s(e,r)))return;let n=f.get(e);n&&n.phase===`running-steps`&&n.peer===r&&(i&&n.role===`responder`&&!n.remoteReady?f.set(e,{phase:`awaiting-remote-ready`,peer:r,timer:n.timer}):g(e,r,n.timer,n.remoteReady))}).catch(t=>h(e,r,Cn(t,`handshake failed`)))},receiveData:(e,t,n)=>{let r=f.get(t);if(!r||!(`queue`in r))return;let i=n===void 0?{data:e}:{data:e,metadata:n},a=r.queue.waiters.shift();a?a[0](i):r.queue.messages.length>=vf?h(t,r.peer,z(`too many pending handshake messages`)):r.queue.messages.push(i)},receiveReady:e=>{let t=f.get(e);if(t&&t.phase!==`active`)switch(t.phase){case`added`:case`running-steps`:case`preparing-ready`:f.set(e,{...t,remoteReady:!0});return;case`awaiting-remote-ready`:g(e,t.peer,t.timer,!0);return;case`awaiting-peer-ready`:m(e,t);return;default:B(t)}},getPeer:e=>f.get(e)?.peer}},tp=e=>e?.phase===`waiting`||e?.phase===`active`,np=e=>{if(!sr(e)||typeof e.k!=`string`)return null;let t=e.t,n=Object.hasOwn(e,`m`);return{key:e.k,streamId:typeof e.s==`string`?e.s:void 0,expectedTrackCount:typeof t==`number`&&Number.isInteger(t)&&t>=0?t:void 0,hasMetadata:n,metadata:n?e.m:void 0}},rp=e=>e?.getTracks?.()??[],ip=e=>typeof e.id==`string`?e.id:void 0,ap=(e,t)=>e!==void 0&&e>0&&t.length<e,op=(e,t,n,r)=>{typeof e.addEventListener==`function`&&typeof e.removeEventListener==`function`&&(e.addEventListener(t,n),r.push(()=>{e.removeEventListener?.(t,n)}))},sp=()=>{let e=new WeakMap;return t=>{let n=e.get(t);return n||(n=crypto.randomUUID(),e.set(t,n)),n}},cp=()=>{let e=new Map,t=new Map,n=new WeakMap;return{getStreamKey:sp(),rememberRemoteStream:(r,i,a)=>{let o=n.get(i);o!==void 0&&e.get(o)===i&&e.delete(o),n.set(i,r),e.set(r,i),a&&t.set(a,i)},getRemoteStream:(n,r)=>e.get(n)??(r?t.get(r):void 0),hasRemoteMedia:()=>e.size>0,clearRemote:()=>{e.clear(),t.clear()}}},lp=(e,t)=>{for(let[n,r]of e.streams)if(r.phase===`waiting`&&(!t||n.id===t))return n},up=e=>{let t=0;for(let n of e.streams.values())n.phase===`waiting`&&t++;return t},dp=({iterate:e,isActive:t,preparePeer:n,getPeerUserId:r,onPeerError:i,onPeerMediaPinChange:a})=>{let o=new Map,s=new Map,[c,l,u]=lt(`peer stream handler`),d=sp(),f=new WeakMap,p=new WeakMap,m=new WeakMap,h=0,g=e=>{let t=o.get(e);return t||(t={identityCache:cp(),metaQueue:[],streams:new Map},o.set(e,t)),t},_=e=>{let t=s.get(e);return t||(t={streams:new Map},s.set(e,t)),t},v=e=>{let t=o.get(e);if(!t)return!1;for(let e of t.streams.values())if(e.phase===`active`)return!0;return!1},y=e=>{a?.(e,v(e)||(e=>!!s.get(e)?.streams.size)(e))},b=async(e,t)=>{let r=t??(n?await n(e):void 0);if(!r)throw vt;return r},x=e=>{let t=e,n=new Set;for(;!n.has(t);){let e=m.get(t);if(!e)break;n.add(t),t=e}return t},S=e=>{let t=rp(e),n=p.get(e);if(n)for(let e of t)n.has(e)||m.delete(e);return p.set(e,new Set(t)),t.map(x)},C=(e,t)=>{if(`active`in e&&e.active===!1)return!1;let n=e.getTracks?.();return n?t&&n.length===0?!1:n.length===0||!n.every(e=>e?.readyState===`ended`):!0},w=(e,t,n,r)=>{t.streams.get(n)===r&&(r.cleanup(),t.streams.set(n,{phase:`inactive`,key:r.key}),y(e))},T=e=>{for(let[t,n]of Array.from(e.streams.entries()))switch(n.phase){case`waiting`:n.cleanup(),e.streams.delete(t);break;case`active`:n.cleanup(),e.streams.set(t,{phase:`inactive`,key:n.key});break;case`inactive`:break;default:B(n)}},E=(e,t,n)=>{let i=r?r(e):e;return t&&n!==void 0?{peerId:e,userId:i,metadata:n}:{peerId:e,userId:i}},D=(e,t)=>{if(!e.metaQueue.length)return null;let n=ip(t),r=n?e.metaQueue.findIndex(e=>!e.streamId||e.streamId===n):0;if(r<0)return null;let i=e.metaQueue[r];return ap(i.expectedTrackCount,rp(t))?null:(e.metaQueue.splice(r,1),i)},O=(e,n)=>{if(!t(e))return!1;let r=o.get(e);if(!r)return!1;let i=D(r,n);return i?(A(e,r,i.key,n,i.hasMetadata,i.metadata),!0):!1},k=(e,t,n)=>{if(tp(t.streams.get(n))||up(t)>=64)return;let r=[];op(n,`addtrack`,()=>{O(e,n)},r),t.streams.set(n,{phase:`waiting`,cleanup:()=>{for(;r.length>0;)r.pop()()}})},A=(e,n,r,i,a,o)=>{if(!t(e))return;n.identityCache.rememberRemoteStream(r,i,ip(i));let s=n.streams.get(i);tp(s)&&s.cleanup();let c=rp(i),u=!!(s?.phase===`active`&&s.hadTracks||c.length>0);if(!C(i,u)){n.streams.set(i,{phase:`inactive`,key:r}),s?.phase===`active`&&y(e);return}let d=a&&o!==void 0?`m:${V(o)}`:``,f=s?.phase===`active`?s.emittedSig:void 0,p=[],m=new Set,h={phase:`active`,key:r,hasMetadata:a,metadata:o,emittedSig:d,hadTracks:u,cleanup:()=>{for(;p.length>0;)p.pop()()}},g=()=>{C(i,u)||w(e,n,i,h)},_=e=>{e&&!m.has(e)&&(m.add(e),u||(u=!0,n.streams.get(i)===h&&(h={...h,hadTracks:!0},n.streams.set(i,h))),op(e,`ended`,g,p))};op(i,`removetrack`,g,p),op(i,`inactive`,g,p),op(i,`addtrack`,()=>{if(n.streams.get(i)===h){for(let e of rp(i))_(e);O(e,i)||g()}},p);for(let e of c)_(e);h={...h,hadTracks:u},n.streams.set(i,h),y(e),f!==d&&l(i,E(e,a,o))};return{addStream:async(t,n,r)=>{let i=d(t),a=Object.hasOwn(n,`metadata`)?(f.set(t,n.metadata),n.metadata):f.get(t),o=S(t);await pn(e(n.target,async(e,n)=>{let c=++h,l=_(e),u=l.streams.get(t);l.streams.set(t,u?.phase===`synced`?{phase:`synced`,syncGen:c,appliedTracks:u.appliedTracks}:{phase:`syncing-initial`,syncGen:c}),y(e);let d=()=>{let n=s.get(e),r=n?.streams.get(t);r?.syncGen===c&&r.phase===`syncing-initial`&&(n.streams.delete(t),n.streams.size||s.delete(e),y(e))},f;try{f=await b(e,n)}catch(e){throw d(),e}if(s.get(e)?.streams.get(t)?.syncGen!==c)return;try{await r({k:i,s:t.id,...o.length>0?{t:o.length}:{},...a===void 0?{}:{m:a}},{target:e})}catch(e){throw d(),e}let p=s.get(e)?.streams.get(t);if(!p||p.syncGen!==c)return;let m=rp(t),g=m.map(x);switch(p.phase){case`syncing-initial`:s.get(e)?.streams.set(t,{phase:`synced`,syncGen:c,appliedTracks:new Set(g)}),g.length!==m.length||g.some((e,t)=>e!==m[t])?g.forEach(e=>f.addTrack(e,t)):f.addStream(t);return;case`synced`:{let e=new Set(g);for(let n of p.appliedTracks.difference(e))f.removeTrack(n,t),p.appliedTracks.delete(n);for(let n of e.difference(p.appliedTracks))f.addTrack(n,t),p.appliedTracks.add(n);return}default:B(p)}}))},removeStream:(t,n)=>{n||(f.delete(t),p.delete(t)),e(n,(e,n)=>{let r=s.get(e),i=r?.streams.get(t);if(r&&(r.streams.delete(t),r.streams.size||s.delete(e)),y(e),n&&i?.phase!==`syncing-initial`&&(n.removeStream(t),i?.phase===`synced`))for(let e of i.appliedTracks.difference(new Set(rp(t))))n.removeTrack(e,t)})},replaceTrack:async(t,n,r)=>{m.set(t,n),m.delete(n),await pn(e(r,async(e,r)=>{let i=s.get(e),a=!1;if(i)for(let[e,r]of i.streams.entries())r.phase===`synced`&&r.appliedTracks.has(t)?(r.appliedTracks.delete(t),r.appliedTracks.add(n),a=!0):r.phase===`syncing-initial`&&rp(e).some(e=>e===t||x(e)===n)&&(a=!0);(a||r)&&await(await b(e,r)).replaceTrack(t,n)}))},receiveStreamMeta:(e,n)=>{if(!t(n))return;let r=np(e);if(!r)return;let a=g(n),o=lp(a,r.streamId),s=o??a.identityCache.getRemoteStream(r.key,r.streamId),c=rp(s);if(s&&(o!==void 0||c.length>0)&&!ap(r.expectedTrackCount,c)){let e=a.metaQueue.findIndex(e=>e.key===r.key);e>=0&&a.metaQueue.splice(e,1),A(n,a,r.key,s,r.hasMetadata,r.metadata);return}s&&ap(r.expectedTrackCount,c)&&k(n,a,s);let l=a.metaQueue.findIndex(e=>e.key===r.key);l>=0?a.metaQueue[l]=r:a.metaQueue.length>=64?(mt(`too many pending stream metadata messages`),i(n,z(`too many pending media metadata messages`))):a.metaQueue.push(r)},receiveRemoteStream:(e,n)=>{if(!t(e))return;let r=g(e),i=D(r,n);i?A(e,r,i.key,n,i.hasMetadata,i.metadata):k(e,r,n)},clearPeer:e=>{let t=o.get(e);t&&(T(t),o.delete(e)),s.delete(e),a?.(e,!1)},clearListeners:()=>{u();for(let[e,t]of o)T(t),y(e)},onPeerStream:(e,n)=>c(e,n,()=>{let e=[];for(let[n,r]of o)if(!t(n))T(r),y(n);else for(let[t,i]of Array.from(r.streams.entries()))i.phase===`active`&&(C(t,i.hadTracks)?e.push([t,E(n,i.hasMetadata,i.metadata)]):w(n,r,t,i));return e})}},fp=16384,pp=65536,mp=65536,hp=40,gp=60,_p=120,vp=1024,yp=16,bp=184320,xp=61440,Sp=400,Cp=5e3,wp=8,Tp=32,Ep=new Set([`v`,`k`,`appId`,`roomId`,`ns`,`hlc`,`peerId`,`userId`,`pub`,`val`,`del`,`cert`,`sig`]),em=(e,t)=>is(`state`,[e.v,e.k,e.appId,e.roomId,e.ns,e.hlc,e.peerId,e.userId,e.pub,e.del===!0?null:t??us(e.val),+(e.del===!0),e.cert?.sig??``]),tm=(e,t=1/0)=>{if(!sr(e)||_n(e).some(e=>!Ep.has(e))||e.v!==1||e.k!==`s`&&e.k!==`u`||!cr(e.appId)||!cr(e.roomId)||!cr(e.ns)||e.ns.length>256||!as(e.hlc)||!cu(e.peerId)||!ba(e.userId)||typeof e.pub!=`string`||!ma(e.pub)||!ur(e.sig)||e.cert!==void 0&&!dr(e.cert))return null;if(e.del!==void 0)return e.del===!0&&e.k===`u`&&e.val===void 0?{rec:e,bytes:Tp,canonVal:void 0}:null;if(!(`val`in e)||e.val===void 0)return null;let n=ls(e.val,t);return Array.isArray(n)?{rec:e,bytes:n[1],canonVal:n[0]}:null},nm=async(e,t,n,r)=>{let i=typeof n.hlc==`number`?[n.hlc,0]:n.hlc??[Date.now(),0],a={v:1,appId:n.appId,roomId:n.roomId,ns:n.ns,hlc:i,peerId:n.peerId,userId:n.userId,pub:pa(t),...n.cert?{cert:n.cert}:{}},o=n.del===!0?{...a,k:`u`,del:!0}:{...a,k:n.kind??`s`,val:n.val},s=await ss(e,em(o,r));return{...o,sig:s}},rm=(e,t)=>os(e.hlc,t.hlc)||pt(e.userId,t.userId)||pt(e.peerId,t.peerId)||pt(e.sig,t.sig),im=(e,t)=>os(e,t)>=0?e:t,am=(e,t)=>({v:e.v,k:e.k,ns:e.ns,hlc:e.hlc,peerId:e.peerId,userId:e.userId,...t?{pub:e.pub}:{},...e.del===!0?{del:!0}:{val:e.val},...e.cert===void 0?{}:{cert:e.cert},sig:e.sig}),om=(e,t,n,r)=>{if(!sr(e)||`appId`in e||`roomId`in e)return null;let i=e.userId,a=e.pub===void 0&&cr(i)?r?.[i]:e.pub;return{...e,appId:t,roomId:n,pub:a}},sm=(e,t,n,r,i,a,o,s)=>{if(!cr(e)||e.length>256)throw z(`${o} requires a non-empty namespace string`);let c=ls(t===void 0?null:t);if(!Array.isArray(c))throw z(`state "${e}" initialValue must be valid JSON`);let l=H(c[0]);if(n!==void 0&&(!lr(n)||n>pp))throw z(`state "${e}" maxBytes must be a positive integer <= ${pp}`);if(r!==void 0&&!i)throw nn(s);let u=null;if(i){if(r===void 0)u=a?[`admin`]:null;else{let e=[r].flat();if(!e.includes(`*`)){let t=e.filter(Boolean);if(!t.length)throw z(`${s} roles must not be empty; use "*" for open`);u=t}}}return[l,n??fp,u]},cm=(e,t)=>{let n=e.entries.get(t);return n&&!n.rec.del?n:void 0},lm=e=>xe(V(e)).byteLength+120,um=e=>e.sig.slice(0,8),dm=e=>z(`state "${e}" exceeds user quota`),fm=({appId:e,getRoomId:t,getSelfId:n,getLocalUserId:r,ensureReady:i,hasRolesPlugin:a,getRolesProvider:o,getScaleProvider:s,isPeerActive:c,isPeerPendingHandshake:l,isDirectPeer:u,getDirectPeerIds:d,isUserOnline:f,getKnownPeerUserId:p,isPeerBanned:m,getPeerRoles:h,makeInternalAction:g,onInvalidRecord:_})=>{let v=new Map,y=fs(gp,_p,512),[b]=fr(512,96),[x]=fr(512,96),S=new Map,C=new Map,w=ot(128),T=new Map,E=new Set,D=new Map,O=ds(),k=!1,A=()=>k,j=e=>c(e)||!!l?.(e),M=e=>T.get(e)??0,N=e=>{if(!e)return;let t=M(e)+1;if(!T.has(e)&&T.size>=4096){for(let e of T.keys())if(!E.has(e)&&!f(e)){T.delete(e);break}}T.set(e,t)},ee=(e,t)=>{!A()&&e&&(t?E.has(e)||(E.add(e),N(e)):E.delete(e)&&N(e))},te=(e,t)=>{e.optimistic=t,e.snapshot=null},ne=e=>{e.optimistic!==null&&(e.optimistic=null,e.snapshot=null)},re=(e,t)=>{let{promise:n,resolve:r,reject:i}=Promise.withResolvers();return e.ops.push({...t,promise:n,resolve:r,reject:i}),Ee(e),n},ie=()=>!!s?.(),ae=(e,t)=>{let n=D.get(e);n&&(D.delete(e),n.resolve(t))},oe=e=>{if(!l?.(e))return c(e)?null:!1;let t=D.get(e);if(!t){let{promise:n,resolve:r}=Promise.withResolvers();t={promise:n,resolve:r,count:0},D.set(e,t)}return t.count>=8?!1:(t.count++,t.promise)},se=async(e,t)=>{if(t&&!await t)return null;let n;try{({roomId:n}=await i())}catch{return null}return A()||!c(e)||m(e)?null:n},P=(e,t,n)=>{let i=0,a=n;for(let n of v.values()){if(n.kind!==`u`||n===t)continue;if(n.optimistic&&e===r()){i++,a+=n.optimistic.bytes;continue}let o=e?n.entries.get(e):void 0;o&&(i++,a+=o.bytes)}return i<32&&a<=mp},F=(e,t,n,r,i)=>({prev:e,peerId:t,userId:n,roles:[...r],timestamp:i}),ce=(e,t,n)=>F(t,e.peerId,e.userId,n,e.hlc[0]),le=(e,t,n,i,a=e.hlc[0],o=f(e.userId))=>{let s=r();return{...F(t,e.peerId,e.userId,n,a),self:!!(s&&e.userId===s),online:o,removed:i}},ue=(e,t)=>{if(m(e.userId))return!1;if(!t)return!0;let n=o();if(!n)return!1;let r=n.getPeerRoles(e.userId);return e.cert?t.some(t=>e.cert.roles.includes(t)&&r.includes(t)):t.some(e=>r.includes(e))},de=(e,t,r,i,a)=>{e.entries.delete(t),e.snapshot=null,e.kind===`s`?e.emit(e.initialValue,F(r.value,n(),r.rec.userId,a,i)):r.rec.del||e.emit(void 0,le(r.rec,r.value,a,!0,i,!1))},I=g?g(`state`,{receiveWhilePending:!0,maxPayloadBytes:262144}):null,fe=(e,t)=>{I&&I.send(e,t===void 0?void 0:{target:t}).catch(G)},pe=e=>{fe({t:`rec`,r:am(e,!0)})},me=async({rec:n,bytes:r,canonVal:i},a,s)=>{let c=t();if(n.appId!==e||n.roomId!==c||n.cert&&n.cert.subUserId!==n.userId)return`invalid`;let l=await ya(n.pub);if(!l||l.userId!==n.userId||!await cs(n.pub,em(n,i),n.sig))return`invalid`;let u=Date.now(),d=v.get(`${n.k}:${n.ns}`)?.entries.get(n.k===`s`?``:n.userId)?.rec.hlc[0]??0,f=Math.min(u+es,Math.max(u+ts,n.cert?n.cert.iat+ts:0,d));if(n.hlc[0]>f||n.cert&&n.hlc[0]<n.cert.iat||m(n.userId))return`drop`;let p=o();if(p){let e=await p.verifyStateRecordRoles(n,a,s);return e.valid?(O.observe(n.hlc[0]),{rec:n,roles:e.roles,bytes:r}):`drop`}return a&&a.length>0?`drop`:(O.observe(n.hlc[0]),{rec:n,roles:[],bytes:r})},he=(e,t,n,r)=>{if(r>e.maxBytes)return;let i=Date.now(),a=w.get(t.userId);if(!a)a=new Map,w.set(t.userId,a);else if(!a.has(e.namespace)&&a.size>=32)return;let o=a.get(e.namespace);if(o&&i-o.seenAt<Cp&&rm(t,o.rec)<=0)return;let s=r;for(let[t,n]of a)t!==e.namespace&&(s+=n.bytes);s>mp||a.set(e.namespace,{slot:e,rec:t,roles:[...n],bytes:r,seenAt:i})},ge=(e,t,n,i,a=!1,o=!1,s=!1)=>{if(A())return null;let c=e.kind===`s`?``:t.userId;if(e.kind===`u`&&!f(c))return o&&he(e,t,n,i),null;let l=e.entries.get(c);if(l&&rm(t,l.rec)<=0)return null;let u=l&&!l.rec.del?l:void 0,d=u?u.value:e.initialValue,p=e.kind===`s`||r()!==``&&t.userId===r(),m=!a&&p&&e.optimistic!==null&&(e.ops.length>0||e.flushState.phase===`stepping`&&os(t.hlc,e.flushState.signingHlc??[e.optimistic.timestamp,0])<=0)&&t.hlc[0]<=Date.now()+1e4;if(t.del){if(e.kind!==`u`||!P(c,e,i))return null;let r={rec:t,value:e.initialValue,prev:d,roles:[...n],bytes:i};return e.entries.set(c,r),m?e.optimistic.prev=e.initialValue:(!a&&p&&ne(e),e.snapshot=null,!s&&u&&e.emit(void 0,le(t,d,n,!0))),r}if(i>e.maxBytes||e.kind===`u`&&!P(c,e,i))return null;let h=t.val,g={rec:t,value:h,prev:d,roles:[...n],bytes:i};if(e.kind===`s`){let r=!a&&e.optimistic!==null&&!m?e.optimistic.value:d,i=ce(t,d,n);if(!a&&e.validate){let t=!1;try{t=e.validate(h,i)}catch{t=!1}if(!t)return null}return e.entries.set(c,g),m?e.optimistic.prev=h:(a||ne(e),e.snapshot=null,s||e.emit(h,r===d?i:ce(t,r,n))),g}let _=!a&&p&&e.optimistic!==null&&!m?e.optimistic.value:d,v=le(t,d,n,!1);if(!a&&e.validate){let t=!1;try{t=e.validate(h,v)}catch{t=!1}if(!t)return null}return e.entries.set(c,g),m?e.optimistic.prev=h:(!a&&p&&ne(e),e.snapshot=null,s||e.emit(h,_===d?v:le(t,_,n,!1))),g},_e=e=>({startedOnline:f(e),startEpoch:M(e)}),ve=async(e,t,n=!1,r)=>{if(A())return null;let i=tm(e,pp);if(!i)return _?.(t),null;if(m(i.rec.userId))return null;let a=v.get(`${i.rec.k}:${i.rec.ns}`);if(!a||!i.rec.del&&i.bytes>a.maxBytes)return null;let o=a.kind===`s`?``:i.rec.userId,{startedOnline:s,startEpoch:c}=a.kind===`u`?r??_e(o):{startedOnline:!0,startEpoch:0};if(a.kind===`s`||s){let e=a.entries.get(o);if(e&&rm(i.rec,e.rec)<=0||!P(o,a,i.bytes)&&a.kind===`u`)return null}let l=await me(i,a.requiredRoles,t);if(A())return null;if(l===`invalid`)return _?.(t),null;if(l===`drop`||m(l.rec.userId))return null;if(a.kind===`u`){let e=M(o);if(s){if(e!==c)return null}else{let t=f(o)&&e===c+1;if(e!==c&&!t)return null}}return ge(a,l.rec,l.roles,l.bytes,!1,n&&!s&&M(o)===c)},ye=()=>{let e=[];for(let t of v.values())for(let[n,r]of t.entries)(t.kind!==`u`||f(n))&&ue(r.rec,t.requiredRoles)&&e.push([t.kind===`s`?`s:${t.namespace}`:`u:${t.namespace}\0${n}`,r]);return e.sort((e,t)=>pt(e[0],t[0])),e},L=e=>{let t={},n=0;for(let[r,i]of ye())if(!(e!==void 0&&pt(r,e)<=0)){if(n>=vp)break;t[r]=[i.rec.hlc,um(i.rec)],n++}return t},be=(e,t,n,r=!1)=>{if(!I||A()||!c(e))return;let i=(t,i,a)=>fe({t:`sync`,p:t,r:i,...a&&n?{n}:{},...r?{f:1}:{}},e);if(!t.length){r||i({},[],!0);return}let a=[],o={},s=[],l=0;for(let e of t){let t=am(e,!1),n=lm(t);s.length>0&&l+n>bp&&(a.push([o,s]),o={},s=[],l=0),o[e.userId]=e.pub,s.push(t),l+=n}s.length>0&&a.push([o,s]),a.forEach(([e,t],n)=>{i(e,t,n===a.length-1)})},R=(e,t)=>{if(I&&e.length&&ie())for(let n of d())n!==t&&!m(n)&&be(n,e,void 0,!0)},V=e=>u(e)&&!m(e),xe=xr({maxPages:yp,canSync:()=>!!I&&v.size>0,getDirectPeers:d,isPeerSendable:V,sendPull:async(e,t)=>{if(!I||A()||!V(e))return;let n={t:`pull`,d:L(t),...t===void 0?{}:{c:t}};await I.send(n,{target:e})}});if(I){let t=(e,t)=>{let n=oe(e);n!==!1&&se(e,n).then(e=>e===null?void 0:t(e)).catch(G)};I.onMessage((n,{peerId:r})=>{if(A()||m(r)||!sr(n))return;let i=n;if(i.t===`rec`){if(!y.consume(r))return;let n=sr(i.r)&&cr(i.r.userId)?i.r.userId:void 0,a=n?_e(n):void 0;t(r,async t=>{let n=om(i.r,e,t);if(!n)_?.(r);else{if(u(r)&&n.peerId===r){let e=p(r);if(e&&e!==n.userId){_?.(r);return}}await ve(n,r,!0,a)}})}else if(i.t===`pull`){if(b(r)||!sr(i.d))return;if(!vr(i.c)){_?.(r);return}let e=hn(i.d);if(e.length>vp){_?.(r);return}let n=new Map;for(let[t,i]of e){if(!Array.isArray(i)||i.length!==2||!as(i[0])||typeof i[1]!=`string`||i[1].length>16){_?.(r);return}n.set(t,[i[0],i[1]])}let a=i.c;t(r,()=>{let e=ye().filter(([e])=>a===void 0||pt(e,a)>0),t=e.slice(0,vp),i=e.length>vp?t[t.length-1][0]:void 0,o=(e,t,n,r)=>{let i=os(e,n);return i>0||i===0&&t!==r},s=[];for(let[e,r]of t){let t=r.rec,i=n.get(e);(!i||o(t.hlc,um(t),i[0],i[1]))&&s.push(t)}if(be(r,s,i),a===void 0&&!xe.isPullInFlight(r))for(let[e,t]of n){let n,i=``;if(e.startsWith(`s:`)){let t=v.get(e);t?.kind===`s`&&(n=t)}else if(e.startsWith(`u:`)){let t=e.indexOf(`\0`);if(t>2){let r=e.slice(t+1),a=v.get(e.slice(0,t));a?.kind===`u`&&f(r)&&(n=a,i=r)}}if(!n)continue;let a=n.entries.get(i),s=a&&ue(a.rec,n.requiredRoles)?a.rec:void 0;if(!s||o(t[0],t[1],s.hlc,um(s))){xe.pullPeer(r,!0);break}}})}else if(i.t===`sync`){if(i.f&&!ie()||(i.f?x:b)(r)||!sr(i.p)||!Array.isArray(i.r))return;if(i.r.length>vp||!vr(i.n)){_?.(r);return}i.f||xe.onSyncPage(r,i.n);let n=i.p,a=new Map;for(let e of i.r)if(sr(e)&&e.k===`u`&&cr(e.userId)){let t=e.userId;a.has(t)||a.set(t,_e(t))}t(r,async t=>{let o=[];for(let s of i.r){if(A()||m(r))return;let i=om(s,e,t,n);if(!i){_?.(r);return}let c=await ve(i,r,!0,i.k===`u`?a.get(i.userId):void 0);c&&o.push(c.rec)}R(o,r)})}})}let U=async(e,t,n)=>{let r=o();if(r){let n=await r.getStateWriteCert(e,t);return[n.cert,n.roles]}if(e&&e.length>0)throw z(`${Et} to update state "${t}": requires [${e.join(`, `)}]`);return[null,[...h(n)]]},W=e=>{for(let t of e)t.resolve()},Se=(e,t)=>{for(let n of e)n.reject(t)},Ce=(e,t)=>{if(!e.optimistic||e.ops.length>0)return;let r=e.optimistic;ne(e);let i=Date.now(),a=n(),o=t?[...h(t)]:[];if(e.kind===`s`){let n=e.entries.get(``)?.value??e.initialValue;n!==r.value&&e.emit(n,F(r.value,a,t,o,i))}else{let n=t?cm(e,t):void 0;n?(r.del||n.value!==r.value)&&e.emit(n.value,{...F(r.del?e.initialValue:r.value,a,t,o,i),self:!0,online:!0,removed:!1}):r.del||e.emit(void 0,{...F(r.value,a,t,o,i),self:!0,online:!0,removed:!0})}},we=(e,t,n,r)=>{A()?W(t):(Ce(e,r),Se(t,n))},Te=(e,t,n)=>n===1&&Array.isArray(ls(t))?z(`state "${e.namespace}" exceeds maxBytes (${e.maxBytes})`):z(`state "${e.namespace}" value must contain only finite JSON numbers`),Ee=t=>{switch(t.flushState.phase){case`pacing`:case`stepping`:return t.flushState.flushPromise;case`idle`:break;default:return B(t.flushState)}let{promise:n,resolve:a}=Promise.withResolvers();return(async()=>{try{for(;!A()&&t.ops.length>0;){if(!(t.ops.some(e=>!!e.urgent)||!Number.isFinite(t.lastBroadcastAt)||A())){let e=Math.min(hp,hp-(performance.now()-t.lastBroadcastAt));e>0&&await new Promise(r=>{let i=!1,a=()=>{i||(i=!0,clearTimeout(o),r())},o=setTimeout(a,e);xn(o),t.flushState={phase:`pacing`,flushPromise:n,wake:a}})}if(A()||t.ops.length===0)break;let{promise:a,resolve:o}=Promise.withResolvers(),s={phase:`stepping`,flushPromise:n,stepPromise:a,signingHlc:null,activeOps:[]};t.flushState=s;try{let n,a,o,c,l;try{if({selfId:n,user:a,roomId:o}=await i(),A()){W(t.ops.splice(0));break}[c,l]=await U(t.requiredRoles,t.namespace,a.userId)}catch(e){we(t,t.ops.splice(0),e,r());continue}if(A()){W(t.ops.splice(0));break}c&&O.observe(c.iat);let u=t.ops.splice(0);if(!u.length)continue;s.activeOps.push(...u);let d=a.userId,f=t.kind===`s`?``:d;for(let r=0;r<wp&&u.length>0;r++){if(A()){W(u),u=[];break}let r=t.entries.get(f),i=r&&!r.rec.del?r:void 0,p=i?i.value:t.initialValue,m=null,h=0,g,_=[],v=im(r?.rec.hlc??Eo,[c?.iat??0,0]),y=Math.max(Date.now(),O.peek(),v[0]);for(let e of u){let i=r?.rec.sig===e.baseSig;if(e.optimisticGen!==void 0&&(i||!e.updater)){e.del?(p=t.initialValue,m=`del`,h=e.prevalidatedBytes??Tp,g=void 0):(p=e.next,m=`set`,h=e.prevalidatedBytes??0,g=e.prevalidatedJson),_.push(e);continue}if(e.del){if(!P(d,t,Tp)){e.reject(dm(t.namespace));continue}p=t.initialValue,m=`del`,h=Tp,g=void 0,_.push(e);continue}let a=e.updater??e.next,o;try{o=typeof a==`function`?a(p):a}catch(t){e.reject(t);continue}let s=ls(o,t.maxBytes);if(typeof s==`number`){e.reject(Te(t,o,s));continue}let[c,u]=s;if(o=H(c),t.kind===`u`&&!P(d,t,u))e.reject(dm(t.namespace));else{if(t.validate){let r=F(p,n,d,l,y),i=!1;try{i=t.kind===`s`?t.validate(o,r):t.validate(o,{...r,self:!0,online:!0,removed:!1})}catch(t){e.reject(t);continue}if(!i){e.reject(z(`state validation failed for "${t.namespace}"`));continue}}p=o,m=`set`,h=u,g=c,_.push(e)}}if(!_.length||!m){u=[];break}let b=Math.min(es,Math.max(ts,c?c.iat-Date.now()+1e3:0,r?r.rec.hlc[0]-Date.now()+1e3:0)),x;try{let r=O.nextHlc(t.namespace,v,b);s.signingHlc=r,x=await nm(a.sign,a.signPubJwk,{kind:t.kind,appId:e,roomId:o,ns:t.namespace,hlc:r,peerId:n,userId:d,...m===`del`?{del:!0}:{val:p},cert:c},g)}catch(e){we(t,_,e,d),u=[];break}finally{s.signingHlc=null}if(A()){ne(t),W(_),u=[];break}if(!ue(x,t.requiredRoles)){Ce(t,d),Se(_,z(`${Et} to update state "${t.namespace}"`)),u=[];break}let S=t.entries.get(f);if(S&&rm(x,S.rec)<=0){if(O.observe(S.rec.hlc[0]),_.some(e=>!!e.updater)){u=_;continue}Ce(t,d),W(_),u=[];break}let C=_[_.length-1]?.optimisticGen,w=C!==void 0&&t.optimistic?.gen===C,T=C!==void 0&&t.optimistic!==null&&t.optimistic.gen>C;w&&ne(t),ge(t,x,l,h,!0,!1,w||T)&&(t.lastBroadcastAt=performance.now(),pe(x)),W(_),u=[];break}u.length>0&&we(t,u,z(`concurrent state contention exceeded for "${t.namespace}"`),d)}finally{s.activeOps.length=0,o()}}}finally{t.flushState={phase:`idle`},a()}})(),n},et=e=>{if(e.optimistic)return e.optimistic.del?e.initialValue:e.optimistic.value;if(e.kind===`s`)return e.entries.get(``)?.value??e.initialValue;let t=r();return t?cm(e,t)?.value??e.initialValue:e.initialValue},tt=e=>{if(A())return`noop`;let t=r();if(!t)return`defer`;if(m(t))return z(`${Et} to update state "${e.namespace}"`);if(e.requiredRoles===null||e.requiredRoles.length===0)return`sync`;let n=o();if(!n)return a()?`defer`:z(`${Et} to update state "${e.namespace}": requires [${e.requiredRoles.join(`, `)}]`);if(!n.isAuthorityResolved())return`defer`;let i=n.getPeerRoles(t);return e.requiredRoles.some(e=>i.includes(e))?`sync`:z(`${Et} to update state "${e.namespace}": requires [${e.requiredRoles.join(`, `)}]`)},nt=(e,t,i)=>{let a=tt(e);if(a===`noop`)return Promise.resolve();if(a instanceof Error)return Promise.reject(a);if(a===`defer`)return re(e,{del:t,next:i});let o=r(),s=n(),c=o?[...h(o)]:[],l=et(e),u=Math.max(Date.now(),O.peek()),d;if(t){if(!P(o,e,Tp))return Promise.reject(dm(e.namespace));let t=e.optimistic?!e.optimistic.del:!!(o&&cm(e,o)),n=++e.optGen;return te(e,{gen:n,del:!0,value:e.initialValue,prev:l,bytes:Tp,timestamp:u}),t&&e.kind===`u`&&e.emit(void 0,{...F(l,s,o,c,u),self:!0,online:!0,removed:!0}),re(e,{del:!0,next:void 0,optimisticGen:n,prevalidatedBytes:Tp})}try{d=typeof i==`function`?i(l):i}catch(e){return Promise.reject(e)}let f=ls(d,e.maxBytes);if(typeof f==`number`)return Promise.reject(Te(e,d,f));let[p,m]=f;if(d=H(p),e.kind===`u`&&!P(o,e,m))return Promise.reject(dm(e.namespace));let g=F(l,s,o,c,u);if(e.validate){let t=!1;try{t=e.kind===`s`?e.validate(d,g):e.validate(d,{...g,self:!0,online:!0,removed:!1})}catch(e){return Promise.reject(e)}if(!t)return Promise.reject(z(`state validation failed for "${e.namespace}"`))}let _=++e.optGen;te(e,{gen:_,del:!1,value:d,prev:l,bytes:m,timestamp:u}),e.kind===`s`?e.emit(d,g):e.emit(d,{...g,self:!0,online:!0,removed:!1});let v=e.kind===`s`?``:o,y=e.entries.get(v)?.rec.sig;return re(e,{del:!1,next:d,...typeof i==`function`?{updater:i}:{},...y===void 0?{}:{baseSig:y},optimisticGen:_,prevalidatedJson:p,prevalidatedBytes:m})},rt=(e,t,n,r,i)=>({namespace:e,initialValue:t,requiredRoles:n,maxBytes:r,entries:new Map,optimistic:null,optGen:0,snapshot:null,clearListeners:i,api:null,ops:[],flushState:{phase:`idle`},lastBroadcastAt:-1/0}),it=(e,t,n)=>(t.api=n,A()||(v.set(e,t),xe.scheduleRepull()),n),at=((e,t,i)=>{let s=`s:${e}`,c=v.get(s);if(c)return c.api;let[l,u,d]=sm(e,t,i?.maxBytes,i?.roles,a()||!!o(),!0,`makeState`,`state role gating`),[f,p,m]=lt(`state handler`),g=i?.validate,_={...rt(e,l,d,u,m),kind:`s`,...g?{validate:g}:{},emit:p},y=()=>{if(_.optimistic){let e=r();return F(_.optimistic.prev,n(),e,e?[...h(e)]:[],_.optimistic.timestamp)}let e=_.entries.get(``);return e?ce(e.rec,e.prev,e.roles):null};return it(s,_,dt({get:()=>et(_),set:e=>nt(_,!1,e),getMeta:y,onChange:(e,t)=>f(e,t,()=>{let e=y();return e?[[et(_),e]]:[]})},[`onChange`]))}),st=((e,t,i)=>{let s=`u:${e}`,c=v.get(s);if(c)return c.api;let[l,u,d]=sm(e,t,i?.maxBytes,i?.roles,a()||!!o(),!1,`makeUserState`,`user state role gating`),[f,m,g]=lt(`user state handler`),_=i?.validate,y={...rt(e,l,d,u,g),kind:`u`,..._?{validate:_}:{},emit:m},b=e=>{let t=r();if(e.length===0)return[!0,t||void 0];let i=e[0];if(!i)return[!1,void 0];let a=n();if(a!==``&&i===a||t!==``&&i===t)return[!0,t||void 0];let o=cm(y,i)?i:p(i)??i;return[t!==``&&o===t,o]},x=()=>{if(!y.optimistic||y.optimistic.del)return null;let e=r();return{...F(y.optimistic.prev,n(),e,e?[...h(e)]:[],y.optimistic.timestamp),self:!0,online:!0,removed:!1}};return it(s,y,dt({get:(...e)=>{let[t,n]=b(e);return t&&y.optimistic?y.optimistic.del?y.initialValue:y.optimistic.value:n===void 0?y.initialValue:cm(y,n)?.value??y.initialValue},getAll:()=>{if(!y.snapshot){let e={};for(let[t,n]of y.entries)n.rec.del||(e[t]=n.value);let t=r();y.optimistic&&t&&(y.optimistic.del?delete e[t]:e[t]=y.optimistic.value),y.snapshot=Object.freeze(e)}return y.snapshot},has:(...e)=>{let[t,n]=b(e);return t&&y.optimistic?!y.optimistic.del:!!(n!==void 0&&cm(y,n))},set:e=>nt(y,!1,e),clear:()=>nt(y,!0),getMeta:(...e)=>{let[t,n]=b(e);if(t&&y.optimistic)return x();let r=n?cm(y,n):void 0;return r?le(r.rec,r.prev,r.roles,!1):null},onChange:(e,t)=>f(e,t,()=>{let e=[],t=r(),n=!1;for(let[r,i]of y.entries)if(y.optimistic&&t&&r===t){n=!0;let t=x();t&&e.push([y.optimistic.value,t])}else i.rec.del||e.push([i.value,le(i.rec,i.prev,i.roles,!1)]);if(y.optimistic&&!n){let t=x();t&&e.push([y.optimistic.value,t])}return e})},[`onChange`]))}),ct=e=>{if(A()||!j(e)||m(e))return;let t=r(),n=!1;for(let e of v.values())if(e.kind===`u`&&(e.flushState.phase!==`idle`||e.ops.length>0||t&&cm(e,t))){n=!0;break}if(n)return(async()=>{try{let t=[];for(let e of v.values()){if(e.kind!==`u`)continue;let n=e.ops.length>0;if(n)for(let n of e.ops)n.urgent=!0,t.push(n.promise.then(G,G));switch(e.flushState.phase){case`pacing`:n&&e.flushState.wake();break;case`idle`:n&&Ee(e);break;case`stepping`:n||t.push(e.flushState.stepPromise);break;default:B(e.flushState)}}if(t.length>0){let e;await Promise.race([Promise.allSettled(t),new Promise(t=>{e=setTimeout(t,Sp),xn(e)})]),e!==void 0&&clearTimeout(e)}let n=r();if(!n||A()||!j(e)||m(e))return;let i={},a=[],o=new Set,s=0;for(let e of v.values()){if(e.kind!==`u`)continue;let t=cm(e,n);if(!t)continue;let r=am(t.rec,!1),c=lm(r);s+c>xp||(i[t.rec.userId]=t.rec.pub,a.push(r),o.add(t.rec.sig),s+=c)}return o.size>0&&C.set(e,o),a.length>0?{ok:!0,p:i,r:a}:void 0}catch{}})()},ut=e=>A()||!j(e)||m(e),ft=async(t,n,r)=>{try{let r=!sr(n.p)||!Array.isArray(n.r)||n.r.length>32,a;if(ut(t)||r){!A()&&r&&_?.(t);return}try{({roomId:a}=await i())}catch{return}if(ut(t))return;let o=n.p,s=p(t),c=[],l=0,u=Date.now();for(let r of n.r){if(ut(t))return;let n=om(r,e,a,o),i=n&&n.k===`u`?tm(n,pp):null;if(!i||s&&i.rec.userId!==s){_?.(t);return}let d=v.get(`u:${i.rec.ns}`);if(!d||d.kind!==`u`||i.bytes>d.maxBytes)continue;let f=await me(i,d.requiredRoles,t);if(ut(t))return;if(f===`invalid`){_?.(t);return}if(f!==`drop`){if((l+=f.bytes)>mp)return;c.push({slot:d,rec:f.rec,roles:f.roles,bytes:f.bytes,seenAt:u})}}!ut(t)&&c.length>0&&S.set(t,c)}finally{r?.()}},mt=(e,t)=>{let n=r();if(!n||!I||A())return;let i=[];for(let e of v.values()){let r=e.entries.get(e.kind===`s`?``:n);r&&r.rec.userId===n&&!t?.has(r.rec.sig)&&ue(r.rec,e.requiredRoles)&&i.push(r.rec)}if(i.length!==0){if(ie())be(e,i,void 0,!0);else for(let t of i)fe({t:`rec`,r:am(t,!0)},e)}},ht=(e,t,n)=>{if(A())return;let r=C.get(e);C.delete(e);let i=S.get(e);if(i){S.delete(e);let n=[];for(let r of i)if(r.rec.userId===t){let e=ge(r.slot,r.rec,r.roles,r.bytes);e&&n.push(e.rec)}else _?.(e);R(n,e)}let a=w.get(t);if(a){w.delete(t);let n=Date.now(),r=[];for(let e of a.values())if(n-e.seenAt<Cp&&v.get(`u:${e.slot.namespace}`)===e.slot&&ue(e.rec,e.slot.requiredRoles)){let t=ge(e.slot,e.rec,e.roles,e.bytes);t&&r.push(t.rec)}R(r,e)}ae(e,!0),n&&I&&v.size>0&&(mt(e,r),xe.onPeerJoined(e,ie()))},gt=e=>{S.delete(e),C.delete(e),y.delete(e),ae(e,!1),xe.onPeerDisconnected(e)};return{makeState:at,makeUserState:st,verifyAndApplyStateRecord:async(e,t)=>!!await ve(e,t),prepareHandshakeReady:ct,stageHandshakeUserState:ft,setUserPresence:ee,onPeerJoined:ht,onPeerDisconnected:e=>{gt(e)},onUserLeft:e=>{if(A()||f(e))return;w.delete(e);let t=Date.now();for(let n of v.values())if(n.kind===`u`){let r=n.entries.get(e);r&&de(n,e,r,t,[...r.roles])}},purgeBannedUser:e=>{if(A())return;ee(e,!1),w.delete(e);let t=r(),n=Date.now(),i=!1;for(let r of v.values()){t&&e===t&&ne(r);let a=r.kind===`s`?``:e,o=r.entries.get(a);o&&(r.kind===`u`||o.rec.userId===e)&&(de(r,a,o,n,[]),r.kind===`s`&&(i=!0))}i&&xe.scheduleRepull()},clearPeer:gt,destroy:()=>{k||(k=!0,xe.destroy(),S.clear(),C.clear(),w.clear(),E.clear(),T.clear(),y.clear(),D.forEach(e=>e.resolve(!1)),D.clear(),v.forEach(e=>{ne(e);let t=e.ops.splice(0),n=[];switch(e.flushState.phase){case`pacing`:e.flushState.wake(),e.flushState={phase:`idle`};break;case`stepping`:n=e.flushState.activeOps.splice(0);break;case`idle`:break;default:B(e.flushState)}W(n),W(t),e.clearListeners()}))}}},pm=50,mm=`beforeunload`,hm=new Set,gm=Object.freeze([]),_m=()=>hm.forEach(e=>e()),vm=(e,t,n)=>{if(e!==void 0&&!Array.isArray(e))throw z(`use must be an array of room plugins`);let r=null,i=null;for(let t of e??[]){let e=t&&typeof t==`object`?t[R]:void 0;if(!e)throw z(`invalid plugin in use[]; expected roles() or scale()`);if(e.kind===`roles`){if(r)throw z(`duplicate plugin "roles" in use[]`);r=e}else{if(i)throw z(`duplicate plugin "scale" in use[]`);i=e}}if(!r&&rr.test(t))throw rn;return r?.selfAsAdmin&&(n===`none`||(n===void 0||n===`local`)&&!bo())&&mt(`roles({selfAsAdmin: true}) with an ephemeral identity orphans the room on close; use identity: 'local' or an imported UserIdentity`),[r,i]},ym=e=>e.phase===`leaving`||e.phase===`left`,bm=e=>e.phase===`direct-pending`||e.phase===`virtual-upgrading`,xm=e=>e.phase===`virtual-only`||e.phase===`virtual-upgrading`,Sm=(e,t,n,r={})=>{let{endpointIdentity:i,clientId:a,appId:o=``,roomId:s=``,password:c=``,maxUsers:l,identity:u,maxReceiveBytes:d,onBeforeLeave:f}=r;if(l!==void 0&&!lr(l))throw tn(`maxUsers`);u!==void 0&&xo({identity:u});let[p,m]=vm(r.use,s,u),h=!!p,g=i&&!(e=>!!(e&&typeof e==`object`&&typeof e.then==`function`))(i)?i:void 0,_=a??(g?g.peerId:uo()),v=g?g.peerId:``,y=``,b={phase:`active`},x=!1,S=s,C=null,w=null,T=null,E=()=>v,D=()=>y,O=()=>ym(b),k=()=>b.phase===`active`,A=()=>{T=null},j=new Set,M=[],N=e=>{let[t,n,r]=lt(e);return M.push(r),[t,n]},[ee,te]=N(`onPeerActivated`),[ne,re]=N(`onPeerDeactivated`),[ie,ae]=N(`onRoomIdChanged`),[oe,se]=N(`onLeave`),[P,F]=N(`onPeerJoin`),[ce,le]=N(`onPeerLeave`),[ue,de]=N(`onUserJoin`),[I,fe]=N(`onUserLeave`),[pe,me]=N(`onError`),he=e=>{O()||me({...e,appId:o,roomId:S})},ge=e=>{x||b.phase!==`active`||(x=!0,b={phase:`setup-failed`},queueMicrotask(()=>{he(e),sr()}))},_e=(i?Promise.resolve(i):po(o,_)).then(e=>(v=e.peerId,e),e=>{throw ge({code:`identity-failed`,message:Sn(e,`endpoint identity resolution failed`),cause:e}),e});_e.catch(G);let ve=v?Promise.resolve(v):_e.then(e=>e.peerId);ve.catch(G);let ye=e=>{e&&e!==S&&(S=e,ae(e))},L=new Map,be=To(o,s,u===void 0?void 0:{identity:u},_).then(e=>(y=e.userId,O()||Et?.setUserPresence(y,!0),A(),e),e=>{throw ge({code:`identity-failed`,message:Sn(e,`identity resolution failed`),cause:e}),e});be.catch(G);let R=p?.selfAsAdmin&&!rr.test(s)?be.then(e=>{let t=((e,t)=>`${ir(e)[0]}~${t}`)(s,e.userId);return O()||ye(t),t}):void 0;R?.catch(G);let V=e=>!!(e&&e.session.phase!==`direct-pending`),H=(e,t)=>t?!!e:V(e),xe=e=>e.session.phase===`direct-active`||bm(e.session)&&e.session.verified,U=e=>{let t=E();return t&&e===t?D():L.get(e)?.userId??w?.getPeerUserId(e)??e},W=e=>{let t=E();return t&&e===t?D()||void 0:L.get(e)?.userId??w?.getPeerUserId(e)},Se=(e,t)=>{let n=0;for(let[r,i]of L)r!==t&&V(i)&&U(r)===e&&n++;return n},Ce=(e,t,n)=>{let r=t.emittedUserId;if(!r||r===n){t.emittedUserId=n,!r&&!O()&&Et?.setUserPresence(n,!0);return}let i=D(),a=Se(r,e)===0,o=Se(n,e)===0;t.emittedUserId=n,O()||(a&&(!i||r!==i)&&(fe({userId:r,peerId:e}),Et?.setUserPresence(r,!1),Et?.onUserLeft(r)),o&&(!i||n!==i)&&(Et?.setUserPresence(n,!0),Et?.onPeerJoined(e,n,Te(e)),de({userId:n,peerId:e,roles:Tt(e)})))},we=(e,t)=>{if(!t)return;let n=L.get(e);n&&!xe(n)&&n.userId!==t&&(n.userId=t,A(),V(n)&&Ce(e,n,t))},Te=e=>L.get(e)?.session.phase===`direct-active`,Ee=e=>V(L.get(e)),et=e=>L.has(e),tt=(e,t=!1)=>{let n=L.get(e)?.session;if(n&&n.phase!==`virtual-only`)return n.phase===`direct-active`||t?n.peer:void 0},nt=(e=!1)=>{let t=[];for(let[n,r]of L)H(r,e)&&t.push(n);return t},rt=(e=!0)=>{let t=[];for(let n of L.keys()){let r=tt(n,!e);r&&t.push([n,r])}return t},it=(e=!0)=>rt(e).map(e=>e[0]),at=(e,t)=>{switch(delete t.deferredReady,t.session.phase){case`virtual-upgrading`:t.session={phase:`virtual-only`,virtual:t.session.virtual},A();return;case`direct-pending`:case`direct-active`:L.delete(e),A();return;case`virtual-only`:return;default:B(t.session)}},st=(e,t)=>{let n=[];for(let[r,i]of L)H(i,t)&&U(r)===e&&n.push(r);return n},ct=e=>{let t=st(e,!1);return t.length?t:st(e,!0)},ut=(e,t=!1)=>{if(!e)return;let n=[],r=new Set,i=e=>{r.has(e)||(r.add(e),n.push(e))};for(let n of Array.isArray(e)?e:[e])if(H(L.get(n),t))i(n);else{let e=st(n,t);e.length?e.forEach(i):i(n)}return n},ft=(e,t=!1)=>H(L.get(e),t)?e:st(e,t).sort((e,t)=>{let n=Te(e);return n===Te(t)?pt(e,t):n?-1:1})[0],gt=e=>!!(e&&C?.isPeerBanned(e)),Tt=(e=E())=>C?.getPeerRoles(e)??gm,Et=null,en=(e,t,n)=>{if(O())return;let r=D();n&&(!r||t!==r)&&Et?.setUserPresence(t,!0),Et?.onPeerJoined(e,t,Te(e));let i=Tt(e);F({peerId:e,userId:t,roles:i}),n&&(!r||t!==r)&&de({userId:t,peerId:e,roles:i})},rn=(e,t,n,r)=>{if(!t)return;let i=D();Et?.onPeerDisconnected(e),re(e),O()||(le({peerId:e,userId:r}),n&&(!i||r!==i)&&(fe({userId:r,peerId:e}),Et?.setUserPresence(r,!1),Et?.onUserLeft(r)))},an=G,on=(e,t)=>{let n=ut(e);return(n?Array.isArray(n)?n:[n]:nt(!1)).flatMap(e=>Ee(e)?[Promise.resolve(t(e,tt(e,!1)))]:((e=>mt(`no peer with id ${e} found`))(e),[]))},sn=e=>{let t=!1,n=()=>{r()},r=wl(e,40,150,()=>{t=!0,j.delete(n)});t||j.add(n)},cn=(e,t,n)=>{let r=tt(e,!0);r&&(!t||r===t||n===bt)&&pr.send(``,{target:e}).catch(G),or(e,t,n)},ln=(e,t)=>{t!==bt&&he({code:`peer-error`,peerId:e,message:Sn(t,`peer error`),cause:t})},un=(e,t)=>{et(e)&&ln(e,t),cn(e,void 0,t)},dn=dp({iterate:on,isActive:Ee,onPeerError:un,preparePeer:e=>{let t=tt(e,!1);return t?Promise.resolve(t):w?w.prepareMediaPeer(e):Promise.reject(vt)},getPeerUserId:U,onPeerMediaPinChange:(e,t)=>{w?.setPeerMediaPinned(e,t)}}),{makeAction:fn,makeInternalAction:_n,makeInternalRequestAction:vn,handleData:yn,clearPeer:bn,clearListeners:xn}=mf({getPeerIds:nt,canReceiveFromPeer:(e,t)=>!gt(e)&&(Ee(e)||Er.canReceiveFromPeer(e,t)),onPeerError:un,getTransport:(e,t)=>{let n=L.get(e)?.session;if(n)switch(n.phase){case`direct-active`:return n.transport;case`direct-pending`:return t?n.transport:void 0;case`virtual-upgrading`:return t?n.transport:n.virtual;case`virtual-only`:return n.virtual;default:return B(n)}},broadcastInline:(e,t,n)=>w?w.broadcastInline(e,t,n):!1,registerActionAuthority:(e,t)=>{if(!C)throw nn(`action role gating`);w?.registerActionAuthority(e,t)},getLocalActionCert:(e,t)=>C?C.getLocalActionCert(e,t):Promise.resolve(null),authorizePeerAction:(e,t,n)=>C?C.authorizePeerAction(e,t,n):!1,getPeerRoles:e=>Tt(e),getPeerUserId:U,resolveSendTarget:ut,resolveRequestTarget:ft,onUnknownType:e=>{e===`@_state`&&!O()&&er()},...d===void 0?{}:{maxReceiveBytes:d}}),wn=async()=>(await ri,[await be,await C?.getAuthorityInfo()]),[Tn,En]=fr(512,8),er=()=>{if(!Et){let e=fm({appId:o,getRoomId:()=>S,getSelfId:E,getLocalUserId:D,ensureReady:async()=>{let[e,t]=await wn();return{selfId:E(),user:e,roomId:t?.roomId??S}},hasRolesPlugin:()=>h,getRolesProvider:()=>C,getScaleProvider:()=>w,isPeerActive:Ee,isPeerPendingHandshake:e=>!(!Er.getPeer(e)||Te(e)),isDirectPeer:Te,getDirectPeerIds:()=>it(!0),isUserOnline:e=>{let t=D();return!!(t&&e===t||Se(e)>0)},getKnownPeerUserId:W,isPeerBanned:e=>!!(e&&gt(e)),getPeerRoles:e=>Tt(e),makeInternalAction:_n,onInvalidRecord:e=>{let t=E();e&&e!==t&&Tn(e)&&(En(e),un(e,tr(`excessive invalid state records`)))}});if(O())e.destroy();else{y&&e.setUserPresence(y,!0);for(let[t,n]of L)V(n)&&e.setUserPresence(U(t),!0)}Et=e}return Et},nr=e=>{let t=L.get(e);if(!t)return[!1,!1,U(e),void 0];let n=V(t),r=t.emittedUserId??t.userId??w?.getPeerUserId(e)??e,i=t.session.phase===`virtual-only`?void 0:t.session.peer,a=xm(t.session)?t.session.virtual:null;L.delete(e),a?.close?.();let o=n&&Se(r,e)===0;return n&&A(),[n,o,r,i]},ar=(e,t)=>{Et?.clearPeer(e),bn(e,t),dn.clearPeer(e)},or=(e,n,r)=>{let i=r===void 0?vt:Cn(r,_t),a=i===bt,o=tt(e,!0);if(n){if(o!==n){if(a){if(w?.markPeerBanned(e),!et(e))return}else return}}else if(!et(e)){a&&w?.markPeerBanned(e);return}let s=L.get(e);if(!a&&o&&s?.session.phase===`virtual-upgrading`){Sr(e,i),Et?.clearPeer(e),at(e,s),o.destroy(),w?.removeDirectPeer(e,o,i),t(e,!1);return}a&&w?.markPeerBanned(e),Sr(e,i),ar(e,i);let[c,l,u,d]=nr(e);rn(e,c,l,u),d?((a||r===wt)&&!O()?sn(d):d.destroy(),w?.removeDirectPeer(e,d,i),t(e,!a&&r!==wt)):c&&w?.removeDirectPeer(e,void 0,i)},sr=()=>{if(ym(b))return b.promise;let{promise:e,resolve:t,reject:r}=Promise.withResolvers();return b={phase:`leaving`,promise:e},(async()=>{f?.(),gr.clear();for(let e of nt(!0))Er.clearPeer(e,St);se();let t=w?it(!1).filter(e=>{let t=L.get(e)?.session;return t&&t.phase!==`virtual-only`&&t.transport.isOpen}):void 0,r=L.size>0&&(!t||t.length>0),i=new AbortController;r&&pr.send(``,{...t?{target:t}:{},signal:i.signal}).catch(G),w&&await w.announceLeave(),r&&await new Promise(e=>{setTimeout(e,pm)}),i.abort();try{w?.destroy();for(let e of j)e();j.clear();let e=nt(!0);for(let t of e){let e=L.get(t);if(!e)continue;let n=e.session.phase===`virtual-only`?null:e.session.peer,r=xm(e.session)?e.session.virtual:null;L.delete(t),n?.destroy(),r?.close?.()}L.clear(),A();for(let t of e)ar(t,St)}finally{b={phase:`left`,promise:e};for(let e of[...M,dn.clearListeners,xn,()=>Et?.destroy()])e();try{an()}finally{n()}}})().then(t,r),e},cr=vn(`ping`);cr.onRequest(()=>``);let ur=_n(`signal`),dr=_n(`stream`,{maxPayloadBytes:65536}),pr=_n(`leave`,{sendToPending:!0,receiveWhilePending:!0}),mr=_n(`hsdata`,{sendToPending:!0,receiveWhilePending:!0,maxPayloadBytes:65536}),hr=_n(`hsready`,{sendToPending:!0,receiveWhilePending:!0,maxPayloadBytes:131072}),gr=new Map,_r=ot(256),vr=(e=!1,t)=>{let n=new Set([D()]);for(let[e,t]of L)V(t)&&n.add(U(e));if(e)for(let[e,r]of gr)e!==t&&n.add(r);return n},yr=(e,t=!1)=>{if(l===void 0||Ee(e))return!1;let n=vr(t,e),r=L.get(e)?.userId??w?.getPeerUserId(e)??_r.get(e)??e;return!n.has(r)&&n.size>=l},br=e=>{let t=L.get(e)?.userId??w?.getPeerUserId(e)??_r.get(e);return!gt(E())&&!gt(e)&&!(t!==void 0&&yr(e,!0))},xr=(e,t,n)=>{if(tt(e,!0)!==t)return;let r=n===yt,i=r?bt:wt;if(r)w?.markPeerBanned(e);else{let t=L.get(e)?.userId??w?.getPeerUserId(e);t&&_r.set(e,t)}let a=r?C?.getBanReason(U(e))??C?.getBanReason(e):void 0;Er.clearPeer(e,i),Et?.clearPeer(e),gr.delete(e),hr.send({ok:!1,err:n,...a===void 0?{}:{reason:a}},{target:e}).catch(G).finally(()=>{tt(e,!0)===t&&or(e,t,i)})},Sr=(e,t)=>{Er.clearPeer(e,t),gr.delete(e)},Cr=(e,t)=>{if(e&&typeof e==`object`&&e.ok===!0){if(Er.getPeer(t)&&!Te(t)&&!gt(t)&&!yr(t)){er().stageHandshakeUserState(t,e,()=>{!O()&&Er.getPeer(t)&&ii(``,t)});return}ii(``,t)}else ii(e,t)},wr=(e,t,n)=>{if(n&&tt(e,!0)!==n)return;let r=L.get(e);if(!r||!bm(r.session))return;if(r.userId=t.userId,A(),gt(e)||gt(t.userId))throw w?.markPeerBanned(e),bt;let i=r.deferredReady;delete r.deferredReady,r.session={...r.session,verified:!0},w?.setPeerSignPublicKey(e,t.peerPubKey),i!==void 0&&queueMicrotask(()=>{let t=L.get(e);t&&xe(t)&&(!n||tt(e,!0)===n)&&Cr(i,e)})},Tr={get selfId(){return E()},appId:o,initialRoomId:s,password:c,...l===void 0?{}:{maxUsers:l},getRoomId:()=>S,setEffectiveRoomId:ye,getLocalEndpointIdentity:()=>_e,getLocalUserIdentity:()=>be,getPeerUserId:U,getKnownPeerUserId:W,getUserPeerIds:ct,setPeerUserId:we,getActivePeerIds:()=>nt(!1),getDirectActivePeerIds:()=>it(!0),getAllPeerIds:()=>nt(!0),isPeerActive:Ee,getPeerHandle:tt,kickPeer:(e,t)=>cn(e,void 0,t),emitError:he,makeInternalAction:_n,deliverRawData:(e,t)=>{gt(e)||yn(e,t)},getRolesProvider:()=>C,getScaleProvider:()=>w,activateVirtualPeer:(e,t)=>{if(!k()||gt(e)||yr(e,!0))return t.close?.(),!1;if(Te(e))return t.close?.(),!0;let n=L.get(e),r=V(n),i=n?.userId??w?.getPeerUserId(e)??e,a=!r&&Se(i,e)===0;if(!n)L.set(e,{session:{phase:`virtual-only`,virtual:t},userId:i,emittedUserId:i});else switch(n.userId=i,n.session.phase){case`virtual-only`:n.session.virtual!==t&&n.session.virtual.close?.(),n.session={phase:`virtual-only`,virtual:t};break;case`virtual-upgrading`:n.session.virtual!==t&&n.session.virtual.close?.(),n.session={...n.session,virtual:t};break;case`direct-pending`:n.session={phase:`virtual-upgrading`,virtual:t,peer:n.session.peer,transport:n.session.transport,verified:n.session.verified},n.emittedUserId=i;break;case`direct-active`:break;default:B(n.session)}return A(),r||en(e,i,a),!0},deactivateVirtualPeer:(e,t)=>{if(Te(e))return;let n=L.get(e);if(!n||!xm(n.session))return;let r=Cn(t,_t),i=n.emittedUserId??n.userId??w?.getPeerUserId(e)??e,a=n.session.virtual;n.session.phase===`virtual-upgrading`?(n.session={phase:`direct-pending`,peer:n.session.peer,transport:n.session.transport,verified:n.session.verified},delete n.emittedUserId):L.delete(e),a.close?.();let o=Se(i,e)===0;A(),et(e)||ar(e,r),rn(e,!0,o,i)},purgeBannedUserState:e=>{Et?.purgeBannedUser(e)},onRolesChanged:A,onPeerActivated:(e,t)=>ee(e,t,()=>rt(!0)),onPeerDeactivated:ne,onRoomIdChanged:ie,onLeave:oe},Er=ep({selfIdP:ve,onPeerHandshake:wf({endpointIdentityP:_e,appId:o,roomId:R??s,getUserIdentity:()=>be,onVerified:wr}).run,onHandshakeError:(e,t)=>{t===bt||gt(e)||he({code:`handshake-failed`,peerId:e,message:Sn(t,`handshake failed`),cause:t})},deferResponderReady:l!==void 0,sendHandshakeData:(e,t,n)=>mr.send(e,{target:t,...n===void 0?{}:{metadata:n}}),sendHandshakeReady:(e,t)=>hr.send(e,{target:t}),onLocalHandshakePassed:(e,t)=>gt(e)?(xr(e,t,yt),!1):!yr(e)||(xr(e,t,Ct),!1),acquireAdmissionSlot:(e,t)=>tt(e,!0)!==t||O()?!1:gt(e)?(xr(e,t,yt),!1):l===void 0||Ee(e)?!0:yr(e,!0)?(xr(e,t,Ct),!1):(gr.set(e,U(e)),!0),beforeSendHandshakeReady:(e,t)=>tt(e,!0)===t&&!gt(e)&&Et?Et.prepareHandshakeReady(e):void 0,onActivate:(e,t)=>{if(gt(e)){gr.delete(e),cn(e,t,bt);return}if(yr(e)){xr(e,t,Ct);return}let n=L.get(e);if(gr.delete(e),!n||!bm(n.session)||n.session.peer!==t)return;let r=n.session.phase===`virtual-upgrading`,i=n.session.phase===`virtual-upgrading`?n.session.virtual:null,a=n.userId??e;n.userId=a,delete n.deferredReady;let o=!r&&Se(a,e)===0;n.session={phase:`direct-active`,peer:t,transport:n.session.transport},i?.close?.(),A(),w?.addDirectPeer(e,t),te(e,t),t.setHandlers({signal:n=>{tt(e,!1)===t&&ur.send(n,{target:e}).catch(G)}}),r?(Ce(e,n,a),Et?.onPeerJoined(e,a,!0)):(n.emittedUserId=a,en(e,a,o))},onFailure:(e,t,n)=>{gr.delete(e),n===bt?xr(e,t,yt):cn(e,t,n)}}),ei,ti,ni=null;if(p)try{let e=p.setup(Tr,R);C=e.provider,ei=e.api}catch(e){ni={error:e},ge({code:`plugin-failed`,plugin:`roles`,message:Sn(e,`roles setup failed`),cause:e})}if(m&&!ni)try{let e=m.setup(Tr);w=e.provider,ti=e.api}catch(e){ni={error:e},ge({code:`plugin-failed`,plugin:`scale`,message:Sn(e,`scale setup failed`),cause:e})}let ri=ni?Promise.reject(ni.error):pn([_e,be,...R?[R]:[]]).then(G);ri.catch(G),w&&!ni&&er();let ii=(e,t)=>{if(!O()){if(e&&typeof e==`object`&&e.ok===!1){if(!Er.getPeer(t)||Te(t))return;if(e.err===`room full`){Er.clearPeer(t,wt),he({code:`room-full`,peerId:t,message:Ct}),or(t,tt(t,!0),wt);return}if(e.err===`peer banned`){let n=typeof e.reason==`string`&&e.reason.length<=512?e.reason:void 0;Er.clearPeer(t,bt),he(((e,t)=>({code:`banned`,message:e?`${yt}: ${e}`:yt,...e===void 0?{}:{reason:e},...t?{peerId:t}:{}}))(n,t)),cn(t,tt(t,!0),bt);return}}Er.receiveReady(t)}};ur.onMessage((e,{peerId:t})=>{tt(t,!1)?.signal(e)}),dr.onMessage((e,{peerId:t})=>{dn.receiveStreamMeta(e,t)}),pr.onMessage((e,{peerId:t})=>or(t,void 0,xt)),mr.onMessage((e,{peerId:t,metadata:n})=>{O()||Er.receiveData(e,t,n)}),hr.onMessage((e,{peerId:t})=>{if(O())return;let n=L.get(t);!n||!xe(n)?n&&bm(n.session)&&!n.session.verified&&Er.getPeer(t)&&(n.deferredReady=e):Cr(e,t)}),e((e,t)=>{if(!k()||!br(t)){e.destroy();return}let n=L.get(t);if(n)switch(n.session.phase){case`virtual-only`:Et?.clearPeer(t);break;case`direct-pending`:case`virtual-upgrading`:{let r=n.session.peer;if(r===e)return;let i=z(`peer replaced`);r.destroy(),Sr(t,i),Et?.clearPeer(t);let a=L.get(t);a&&tt(t,!0)===r&&at(t,a);break}case`direct-active`:{let r=n.session.peer;if(r===e)return;let i=z(`peer replaced`);r.destroy(),Sr(t,i);let[a,o,s]=nr(t);ar(t,i),rn(t,a,o,s),w?.removeDirectPeer(t,r,i);break}default:B(n.session)}let r=((e,t)=>({get isOpen(){let n=e.channel?.readyState;return(!t||t())&&!e.isDead&&n!==`closing`&&n!==`closed`},get bufferedAmount(){return typeof e.channel?.bufferedAmount==`number`?e.channel.bufferedAmount:0},get maxBulkFrameBytes(){let t=e.connection?.sctp?.maxMessageSize;return typeof t==`number`&&Number.isFinite(t)&&t>=65536?lc:cc},sendFrame:t=>{e.sendData(t)},waitForDrain:n=>n?.aborted||t&&!t()||e.isDead?!1:!e.channel||Cl(e.channel,n),close:()=>e.destroy()}))(e,()=>{let e=L.get(t)?.session;return!!(e&&e.phase!==`virtual-only`&&e.transport===r)}),i=L.get(t);i?.session.phase===`virtual-only`?(delete i.deferredReady,i.session={phase:`virtual-upgrading`,virtual:i.session.virtual,peer:e,transport:r,verified:!1}):L.set(t,{session:{phase:`direct-pending`,peer:e,transport:r,verified:!1}}),Er.addPeer(t,e),e.setHandlers({data:n=>{tt(t,!0)!==e||gt(t)||w?.handleFrame(t,n)||yn(t,n)},stream:e=>{gt(t)||dn.receiveRemoteStream(t,e)},close:()=>or(t,e,vt),error:n=>{ht(`peer`,n),tt(t,!0)===e&&ln(t,n),or(t,e,n)}}),Er.start(t,e)}),mn&&(an=(e=>(hm.add(e),hm.size===1&&addEventListener(mm,_m),()=>{hm.delete(e),hm.size||removeEventListener(mm,_m)}))(()=>{sr().catch(G)}));let ai={ready:ri,makeAction:fn,makeState:((e,t,n)=>er().makeState(e,t,n)),makeUserState:((e,t,n)=>er().makeUserState(e,t,n)),leave:sr,ping:async e=>{let t=Date.now();return await cr.request(``,{target:e}),Date.now()-t},getSelf:async()=>{let[e,t]=await wn();return{peerId:E(),userId:e.userId,identityPersistence:e.persistence??`none`,roomId:t?.roomId??S,baseRoomId:t?.baseRoomId??s,isAdmin:t?.isAdmin??!1,roles:t?.roles??[]}},getPeers:()=>gn(nt(!1).map(e=>{let t=tt(e,!1),n=!!t;return[e,{userId:U(e),connection:t?t.connection:null,direct:n,hops:n?1:w?.getRoute(e)?.hops??2,roles:[...Tt(e)]}]})),getUsers:()=>{if(T)return T;let e=D(),t={};for(let n of nt(!1)){let r=U(n);e&&r===e||(t[r]??={peerIds:[],roles:Tt(r)}).peerIds.push(n)}let n={};for(let[e,r]of hn(t))n[e]=Object.freeze({peerIds:Object.freeze(r.peerIds),roles:Object.isFrozen(r.roles)?r.roles:Object.freeze([...r.roles])});return T=Object.freeze(n)},addStream:(e,t={})=>dn.addStream(e,t,dr.send),removeStream:(e,t={})=>{dn.removeStream(e,t.target)},replaceTrack:(e,t,n={})=>dn.replaceTrack(e,t,n.target),...ei,...ti,onPeerJoin:(e,t)=>P(e,t,()=>nt(!1).map(e=>[{peerId:e,userId:U(e),roles:[...Tt(e)]}])),onPeerLeave:ce,onUserJoin:(e,t)=>ue(e,t,()=>{let e=D(),t=[],n=new Set;for(let r of nt(!1)){let i=U(r);e&&i===e||n.has(i)||(n.add(i),t.push([{userId:i,peerId:r,roles:[...Tt(r)]}]))}return t}),onUserLeave:I,onPeerStream:dn.onPeerStream,onError:pe};return dt(ai,[`onPeerJoin`,`onPeerLeave`,`onUserJoin`,`onUserLeave`,`onPeerStream`,`onError`,...ei?[`onRoleChange`]:[]]),[ai,{localEndpointP:_e,effectiveRoomIdP:R,hasSetupFailed:()=>x,getScaleProvider:()=>w,setOnScaleTargetsChanged:e=>{w?.setOnTargetsChanged(e)},canConnectPeer:br,emitError:e=>{O()||me(e)}}]},Cm=5333,wm=[233,533,1333],Tm=(e,t)=>{let n={...e};for(let[e,r]of hn(t))r!==void 0&&(n[e]=r);return n},Em=(e,t)=>{let n=e.get(t);return n||(n=new Map,e.set(t,n)),n},eh=({defaultConfig:e,init:t,subscribe:n,announce:r})=>{let i=uo(),a=new Map;return((o,s,...c)=>{if(!o)throw z(`config map required`);if(c.length>0&&c[0]!==void 0)throw z(`joinRoom takes 2 arguments; register error listeners via room.onError(fn)`);let l=e?Tm(e,o):o,{appId:u}=l;if(!u)throw cn(`appId`);if(!s)throw cn(`roomId`);if(l.maxReceiveBytes!==void 0&&!lr(l.maxReceiveBytes))throw tn(`maxReceiveBytes`);if(l.maxUsers!==void 0&&!lr(l.maxUsers))throw tn(`maxUsers`);xo(l);let d=a.get(u)?.get(s);if(d?.phase===`occupied`)throw z(`already joined room "${s}" for appId "${u}"`);d?.phase===`leaving`&&d.finalizeCleanup();let f={phase:`active`},p=`unconfirmed`,m=s,h,g=G,_=G,v=G,y=()=>f.phase!==`active`,b=new Map,x=[],S=e=>wn(ve,u,e),C=e=>{let t=a.get(u);if(!t)return;let n=t.get(s);if(n&&e(n)&&t.delete(s),m!==s){let n=t.get(m);n&&e(n)&&t.delete(m)}t.size===0&&a.delete(u)},w=()=>{if(f.phase!==`left`){f={phase:`left`,relaysStopped:!1},g=G,C(e=>e.phase===`occupied`&&e.room===D||e.phase===`leaving`&&e.finalizeCleanup===w);for(let e of b.values())e.connectedPeer&&!e.connectedPeer.isDead&&e.connectedPeer.destroy(),e.answeringPeer&&!e.answeringPeer.isDead&&e.answeringPeer.destroy(),dd(e),od(e),e.connection={phase:`disconnected`};b.clear(),v()}},T=e=>{for(let t of e)t.announce.phase===`active`&&(t.announce.timer=bn(t.announce.timer))},E=[],[D,O]=Sm(e=>{g=e},(e,t=!0)=>{if(f.phase===`left`)return;let n=b.get(e);n?.connectedPeer&&ld(n,n.connectedPeer),rd(b),t&&_()},w,{clientId:i,appId:u,roomId:s,...l.password===void 0?{}:{password:l.password},...l.maxUsers===void 0?{}:{maxUsers:l.maxUsers},...l.use===void 0?{}:{use:l.use},...l.identity===void 0?{}:{identity:l.identity},...l.maxReceiveBytes===void 0?{}:{maxReceiveBytes:l.maxReceiveBytes},onBeforeLeave:()=>{f.phase===`active`&&(f={phase:`leaving-flush`}),T(E);let e=Em(a,u),t={phase:`leaving`,finalizeCleanup:w},n=e.get(s);if(n&&n.phase===`occupied`&&n.room!==D||e.set(s,t),m!==s){let n=e.get(m);n&&n.phase===`occupied`&&n.room!==D||e.set(m,t)}}});try{let e=O.localEndpointP.then(e=>e.peerId);e.catch(G);let i=e=>{f.phase!==`left`&&O.emitError(e)},o={config:l,appId:u,roomId:s,peerId:``},c=O.effectiveRoomIdP?.then(e=>{if(m=e,o.roomId=e,e!==s&&f.phase===`active`){let t=Em(a,u),n=t.get(e);n?.phase===`leaving`&&n.finalizeCleanup(),t.has(e)||t.set(e,{phase:`occupied`,room:D})}return e});c?.catch(G);let d=e=>{let t=c?c.then(e):e(s);return t.catch(G),t},C=d(e=>pi(S(e))),w=pn([c??Promise.resolve(s),e]).then(([e,t])=>(h=t,o.peerId=t,pi(wn(S(e),t))));w.catch(G);let k=d(e=>hi(l.password??``,u,e)),A=e=>async(t,n,r)=>({type:t.type,sdp:await e(k,t.sdp,su(t.type,n,r))}),j=A(vi),M=A(_i),N=!1,ee=!1,{checkout:te,getOffers:ne,claimLeased:re,reclaimLeased:ie,destroy:ae}=vd(()=>rf(!0,l)),oe=async(e,t,n)=>{let r=await e.getOffer();if(!r||r.type!==`offer`)throw z(`failed to get offer for peer`);return(await M(r,t,n)).sdp},se=(e,t)=>{if(y()){e.destroy();return}let n=pd(b,t);if(n.connectedPeer&&n.connectedPeer!==e){if(mu(n.connectedPeer)!==`stale`){e.destroy();return}ud(n)}cd(n,e),g(e,t),dd(n),e.isDead&&n.connectedPeer===e&&(ld(n,e),rd(b))},P=!!l.passive,F=G,ce=G;_=()=>{F(),P||!N||ee||(ee=!0,queueMicrotask(()=>{ee=!1,f.phase===`active`&&ce()}))};let{handleMessage:le,dialPeer:ue}=md({appId:u,getRoomId:()=>m,config:l,peerStates:b,getRootTopicPlaintext:()=>S(m),rootTopicP:C,selfTopicP:w,toPlain:j,toCipher:M,isLeaving:y,onError:i,checkoutOffers:te,claimLeasedOffer:re,reclaimLeasedOffer:ie,encryptOffer:oe,initPeer:rf,connectPeer:se,disconnectPeer:(e,t)=>{if(f.phase===`left`)return;let n=b.get(t);n?.connectedPeer===e&&(ud(n),rd(b),_())},announceIntervals:x,announceIntervalMs:Cm,getSelfIdNow:()=>h,selfIdP:e,onPeerDiscovered:e=>{O.canConnectPeer(e)&&O.getScaleProvider()?.notePeerDiscovered(e)&&F()},shouldConnectPeer:(e,t)=>O.canConnectPeer(e)&&(O.getScaleProvider()?.shouldConnectPeer(e,t)??!0)});F=()=>{let e=O.getScaleProvider();if(!(y()||P||!e))for(let t of e.getTargetNeighbors())ue(t)};let de=t(l);E=(Array.isArray(de)?de:[de]).map(e=>{let t=Promise.resolve(e);return t.catch(G),{rawItem:e,relayP:t,leaseReleased:!1,subscription:{phase:`booting`},announce:{phase:`waiting`},gen:0,intervalMs:Cm,attempts:0,errors:0,initial:`pending`}});let I=e=>{e.leaseReleased||(e.leaseReleased=!0,oc(e.rawItem))};v=()=>{if(!(f.phase===`left`&&f.relaysStopped)){f={phase:`left`,relaysStopped:!0},T(E);for(let e of E){let t=e.subscription;e.subscription={phase:`closed`},e.gen+=1,e.announce={phase:`closed`},t.phase===`subscribed`&&t.unsub(),t.phase!==`subscribing`&&I(e)}ae()}};let fe=E.length,pe=e=>{p===`error-reported`||O.hasSetupFailed()||y()||(p=`error-reported`,queueMicrotask(()=>{!y()&&!O.hasSetupFailed()&&i({code:`relay-failed`,message:Sn(e,`all signaling relays failed`),appId:u,roomId:m,...e===void 0?{}:{cause:e}})}))},me=e=>{p===`unconfirmed`&&fe>0&&E.every(e=>e.subscription.phase===`boot-failed`)&&pe(e)},he=(e,t)=>{switch(e.subscription.phase){case`booting`:case`subscribing`:e.subscription={phase:`boot-failed`},me(t);return;case`subscribed`:case`closed`:case`boot-failed`:return;default:B(e.subscription)}};E.forEach(e=>{let t=e.relayP[be];typeof t==`function`&&t().then(t=>{t&&he(e,t)})});let ge=E.map(async(t,r)=>{let i,a,s;try{[i,a]=await pn([C,w])}catch{return t.subscription={phase:`closed`},I(t),G}if(y())return t.subscription={phase:`closed`},I(t),G;try{s=await t.relayP}catch(e){return he(t,e),I(t),G}if(y())return t.subscription={phase:`closed`},I(t),G;t.subscription={phase:`subscribing`};try{let c=await n(s,i,a,le(r),t=>e.then(e=>ne(t,(t,n)=>oe(t,e,n))),o);return y()||t.subscription.phase===`closed`?(c(),t.subscription={phase:`closed`},I(t),G):(t.subscription={phase:`subscribed`,unsub:c},p===`unconfirmed`&&(p=`healthy`),c)}catch(e){return t.subscription={phase:`boot-failed`},I(t),me(e),G}});return P||pn([C,w]).then(([e,t])=>{if(y())return;let n=(e,t)=>!y()&&e.announce.phase===`active`&&e.gen===t,i=async(a,s,c,u)=>{if(!n(s,u))return;let d,f=s.initial===`pending`;try{d=await r(a,e,t,o),s.errors=0,f&&(s.initial=`succeeded`)}catch(e){if(y()||s.announce.phase===`closed`)return;if(s.errors===0&&l.relayConfig?.warnOnRelayFailure!==!1&&mt(`announce failed - ${Sn(e,``)}`),s.errors+=1,f){s.initial=`failed`;let t=E.some(e=>e.initial===`succeeded`),n=fe>0&&E.every(e=>e.subscription.phase===`boot-failed`||e.announce.phase!==`waiting`&&e.initial!==`pending`);!t&&n&&pe(e)}}if(!n(s,u))return;if(typeof d==`number`)x[c]=d,s.intervalMs=d;else if(typeof d==`object`&&d){if(`stopAnnouncing`in d){s.announce={phase:`closed`};return}s.intervalMs=d.nextAnnounceMs,N||=d.reannounceOnDisconnect===!0}let p=s.attempts++,m=wm[p]??(p===3&&typeof d==`object`?Cm:void 0),h=typeof m==`number`?Math.min(s.intervalMs,m):s.intervalMs,g=setTimeout(()=>{s.announce.phase===`active`&&s.announce.timer===g&&(s.announce.timer=null),i(a,s,c,u)},h);xn(g),s.announce.phase===`active`?s.announce.timer=g:clearTimeout(g)};ce=()=>{T(E),E.forEach((e,t)=>{if(e.subscription.phase!==`subscribed`||e.announce.phase===`closed`)return;let r=++e.gen;e.attempts=0,e.announce={phase:`active`,timer:null},e.relayP.then(a=>{a&&n(e,r)&&i(a,e,t,r)},G)})},ge.forEach((e,t)=>{let r=E[t];r&&e.then(e=>{if(y()||e===G||r.announce.phase!==`waiting`)return;let{gen:a}=r;r.announce={phase:`active`,timer:null},r.relayP.then(e=>{e&&n(r,a)&&i(e,r,t,a)},G)},G)})},G),O.setOnScaleTargetsChanged(e=>{if(!y()&&!P)for(let t of e)ue(t)}),Em(a,u).set(s,{phase:`occupied`,room:D}),D}catch(e){throw f={phase:`left`,relaysStopped:!1},v(),D.leave().catch(G),e}})},th=6e4,nh=(e,t,n,r)=>({kind:t,appId:e.appId,roomId:e.roomId,rootTopic:n,selfTopic:r,peerId:e.peerId}),r=({defaultConfig:e,steadyAnnounceIntervalMs:t=th,reannounceOnDisconnect:n=!0,init:r,subscribeTopic:i,publishTopic:a})=>eh({...e===void 0?{}:{defaultConfig:e},init:r,subscribe:async(e,t,n,r,o,s)=>{let c=!1,l=(r,i)=>{if(!c)try{Promise.resolve(a(e,r,i,nh(s,`signal`,t,n))).catch(G)}catch{}},u=(e,t)=>{if(!c)return r(e,t,l)},d=await i(e,n,u,nh(s,`self`,t,n)),f;try{f=await i(e,t,u,nh(s,`root`,t,n))}catch(e){throw c=!0,d(),e}return()=>{c||(c=!0,d(),f())}},announce:async(e,r,i,o)=>{let s=await a(e,r,{peerId:o.peerId},nh(o,`announce`,r,i));return typeof s==`number`?s:typeof s==`object`&&s?`stopAnnouncing`in s?s:{nextAnnounceMs:s.nextAnnounceMs??t,reannounceOnDisconnect:s.reannounceOnDisconnect??n}:{nextAnnounceMs:t,reannounceOnDisconnect:n}}}),ih=Object.freeze,ah=115792089237316195423570985008687907853269984665640564039457584007908834671663n,oh=115792089237316195423570985008687907852837564279074904382605163141518161494337n,sh=55066263022277343669578718895168534326250603453777594175500187360389116729240n,ch=32670510020758816978083085130507043184471273380659243275938904335757337482424n,lh=ih({p:ah,n:oh,h:1n,a:0n,b:7n,Gx:sh,Gy:ch}),uh=32,dh=e=>e instanceof Uint8Array||ArrayBuffer.isView(e)&&e.constructor.name===`Uint8Array`&&e.BYTES_PER_ELEMENT===1,fh=(e,t,n=``)=>{if(dh(e)&&(t===void 0||e.length===t))return e;let r=dh(e),i=t===void 0?``:` of length ${t}`,a=r?`length=${e.length}`:`type=${typeof e}`,o=(n?`"${n}" `:``)+`expected Uint8Array`+i+`, got `+a;throw r?RangeError(o):TypeError(o)},ph=(e,t)=>{if(typeof e!=`boolean`)throw TypeError(`"${t}" expected boolean, got type=${typeof e}`);return e},mh=(e,t,n)=>(e=>Uint8Array.from(e))(fh(e,n,t)),hh=(e,t)=>e.toString(16).padStart(t,`0`),gh=Array.from({length:256},(e,t)=>hh(t,2)),_h=e=>{let t=[],n=``;for(let r of fh(e))t.push(gh[r]),t.length===4096&&(n+=t.join(``),t.length=0);return n+t.join(``)},vh=e=>{let t=`hex invalid`;if(typeof e!=`string`)throw TypeError(t);if(e.length%2||!/^[\da-f]*$/i.test(e))throw RangeError(t);let n=new Uint8Array(e.length/2);for(let t=0,r=0;t<n.length;t++,r+=2){let i=e.charCodeAt(r),a=e.charCodeAt(r+1);n[t]=((i&15)+(i>>6)*9)*16+(a&15)+(a>>6)*9}return n},yh=()=>{let e=globalThis?.crypto?.subtle;if(e)return e;throw Error(`crypto.subtle must be defined, consider polyfill`)},bh=(...e)=>{let t=0;for(let n of e)t+=fh(n).length;let n=new Uint8Array(t),r=0;for(let t of e)n.set(t,r),r+=t.length;return n},xh=(e=uh)=>{if(typeof e!=`number`)throw TypeError(`"len" expected number, got `+typeof e);if(!Number.isSafeInteger(e)||e<0)throw RangeError(`"len" expected non-negative safe integer, got `+e);let t=globalThis?.crypto;if(typeof t?.getRandomValues!=`function`)throw Error(`crypto.getRandomValues must be defined, consider polyfill`);return t.getRandomValues(new Uint8Array(e))},Sh=BigInt,Ch=(e,t,n,r=`bad number: out of range`)=>{if(typeof e!=`bigint`)throw TypeError(`bad number: expected bigint, got `+typeof e);if(t<=e&&e<n)return e;throw RangeError(r)},K=(e,t=ah)=>(e%=t)>=0n?e:t+e,wh=e=>K(e,oh),Th=(e,t)=>{if(e===0n)throw Error(`invert: expected non-zero number`);if(t<=1n)throw Error(`invert: expected modulus > 1, got `+t);let n=K(e,t),r=t,i=0n,a=1n;for(;n!==0n;){let e=r/n,t=r-n*e,o=i-a*e;r=n,n=t,i=a,a=o}if(r!==1n)throw Error(`invert: does not exist`);return K(i,t)},Eh=e=>{let t=vg[e];if(typeof t!=`function`)throw Error(`hashes.`+e+` not set`);return t},eg=(e,t,n)=>fh(Eh(e)(t,n),uh,`digest`),tg=async(e,t,n)=>fh(await Eh(e)(t,n),uh,`digest`),ng=e=>{if(e instanceof ug)return e;throw TypeError(`Point expected`)},rg=`bad point: not on curve`,ig=e=>K(K(e*e)*e+7n),ag=e=>Ch(e,0n,ah),og=e=>Ch(e,1n,ah),sg=e=>Ch(e,1n,oh),cg=e=>!(e&1n),lg=e=>{let t=ig(og(e)),n=1n;for(let e=t,r=115792089237316195423570985008687907853269984665640564039457584007908834671664n/4n;r>0n;r>>=1n)r&1n&&(n=n*e%ah),e=e*e%ah;if(K(n*n)!==t)throw Error(`sqrt invalid`);return new ug(e,cg(n)?n:K(-n),1n)},ug=class e{static BASE;static ZERO;X;Y;Z;constructor(e,t,n){this.X=ag(e),this.Y=og(t),this.Z=ag(n),ih(this)}static CURVE(){return lh}static fromAffine(t){let{x:n,y:r}=t;return n===0n&&r===0n?fg:new e(n,r,1n)}static fromBytes(t){fh(t);let n=t.length,r=t[0],i=hg(t,1,33);try{if(n===33&&(r===2||r===3)){let e=lg(i);return r===3?e.negate():e}if(n===65&&r===4)return new e(i,hg(t,33,65),1n).assertValidity()}catch{throw Error(rg)}throw Error(rg)}static fromHex(t){return e.fromBytes(vh(t))}get x(){return this.toAffine().x}get y(){return this.toAffine().y}equals(e){let{X:t,Y:n,Z:r}=this,{X:i,Y:a,Z:o}=ng(e);return K(t*o)===K(i*r)&&K(n*o)===K(a*r)}is0(){return this.Z===0n}negate(){return new e(this.X,K(-this.Y),this.Z)}double(){return this.add(this)}add(t){let{X:n,Y:r,Z:i}=this,{X:a,Y:o,Z:s}=ng(t),c=0n,l=0n,u=0n,d=0n,f=K(7n*3n),p=K(n*a),m=K(r*o),h=K(i*s),g=K(n+r),_=K(a+o);g=K(g*_),_=K(p+m),g=K(g-_),_=K(n+i);let v=K(a+s);return _=K(_*v),v=K(p+h),_=K(_-v),v=K(r+i),l=K(o+s),v=K(v*l),l=K(m+h),v=K(v-l),d=K(c*_),l=K(f*h),d=K(l+d),l=K(m-d),d=K(m+d),u=K(l*d),m=K(p+p),m=K(m+p),h=K(c*h),_=K(f*_),m=K(m+h),h=K(p-h),h=K(c*h),_=K(_+h),p=K(m*_),u=K(u+p),p=K(v*_),l=K(g*l),l=K(l-p),p=K(g*m),d=K(v*d),d=K(d+p),new e(l,u,d)}subtract(e){return this.add(ng(e).negate())}multiply(e,t=!0){if(ph(t,`safe`),!t&&e===0n)return fg;if(sg(e),e===1n)return this;if(this.equals(dg))return h_(e).p;let n=fg,r=fg,i=this;for(let a=0;t?a<256:e>0n;a++)e&1n?n=n.add(i):t&&(r=r.add(i)),i=i.double(),e>>=1n;return n}multiplyUnsafe(e){return this.multiply(e,!1)}toAffine(){let{X:e,Y:t,Z:n}=this;if(n===0n)return{x:0n,y:0n};if(n===1n)return{x:e,y:t};let r=Th(n,ah);if(K(n*r)!==1n)throw Error(`inverse invalid`);return{x:K(e*r),y:K(t*r)}}assertValidity(){if(this.is0())throw RangeError(`bad point: ZERO`);let{x:e,y:t}=this.toAffine();if(og(e),og(t),K(t*t)!==ig(e))throw RangeError(rg);return this}toBytes(e=!0){ph(e,`isCompressed`);let{x:t,y:n}=this.assertValidity().toAffine(),r=gg(t);return e?bh((e=>Uint8Array.of(cg(e)?2:3))(n),r):bh(Uint8Array.of(4),r,gg(n))}toHex(e){return _h(this.toBytes(e))}},dg=new ug(sh,ch,1n),fg=new ug(0n,1n,0n);ug.BASE=dg,ug.ZERO=fg;var pg=(e,t,n)=>dg.multiply(t,!1).add(e.multiply(n,!1)).assertValidity(),mg=e=>Sh(`0x`+(_h(e)||`0`)),hg=(e,t,n)=>mg(e.subarray(t,n)),gg=e=>vh(hh(Ch(e,0n,2n**256n),64)),_g=`SHA-256`,vg={hmacSha256Async:async(e,t)=>{fh(e,void 0,`key`);let n=yh(),r=mh(t,`message`);try{let t={name:`HMAC`,hash:_g,length:e.length*8},i=await n.importKey(`raw`,e,t,!1,[`sign`]);return new Uint8Array(await n.sign(`HMAC`,i,r))}finally{r.fill(0)}},hmacSha256:void 0,sha256Async:async e=>new Uint8Array(await yh().digest(_g,fh(e,void 0,`message`))),sha256:void 0},yg=e=>{if(e=e===void 0?xh(48):e,fh(e),e.length<48||e.length>1024)throw RangeError(`expected 48-1024b`);return gg(K(mg(e),oh-1n)+1n)},bg=e=>Uint8Array.from(`BIP0340/`+e,e=>e.charCodeAt(0)),xg=(e,...t)=>{let n=eg(`sha256`,bg(e));return eg(`sha256`,bh(n,n,...t))},Sg=(e,...t)=>tg(`sha256Async`,bg(e)).then(e=>tg(`sha256Async`,bh(e,e,...t))),Cg=e=>{let t=(e=>Ch(mg(fh(e,uh,`secret key`)),1n,oh,`invalid secret key: outside of range`))(e),{x:n,y:r}=dg.multiply(t).assertValidity().toAffine();return{d:cg(r)?t:wh(-t),px:gg(n)}},wg=e=>wh(mg(e)),Tg=(...e)=>wg(xg(`challenge`,...e)),Eg=async(...e)=>wg(await Sg(`challenge`,...e)),e_=e=>Cg(e).px,t_=(e=>t=>{let n=yg(t);return{secretKey:n,publicKey:e(n)}})(e_),n_=(e,t,n)=>{let r=mh(e,`message`),{px:i,d:a}=Cg(t);return{m:r,px:i,d:a,a:mh(n,`auxRand`,uh)}},r_=e=>{let t=wg(e);if(t===0n)throw Error(`sign failed: k is zero`);let{px:n,d:r}=Cg(gg(t));return{rx:n,k:r}},i_=(e,t,n,r)=>bh(t,gg(wh(e+n*r))),a_=`invalid signature produced`,o_=(e,t,n=xh(uh))=>{let{m:r,px:i,d:a,a:o}=n_(e,t,n),{rx:s,k:c}=r_(xg(`nonce`,gg(a^mg(xg(`aux`,o))),i,r)),l=i_(c,s,Tg(s,i,r),a);if(!l_(l,r,i))throw Error(a_);return l},s_=async(e,t,n=xh(uh))=>{let{m:r,px:i,d:a,a:o}=n_(e,t,n),{rx:s,k:c}=r_(await Sg(`nonce`,gg(a^mg(await Sg(`aux`,o))),i,r)),l=i_(c,s,await Eg(s,i,r),a);if(!await u_(l,r,i))throw Error(a_);return l},c_=(e,t,n,r)=>{let i=fh(e,64,`signature`),a=fh(t,void 0,`message`),o=fh(n,uh,`publicKey`),s,c,l,u;try{s=lg(mg(o)),c=og(hg(i,0,uh)),l=sg(hg(i,uh,64)),u=bh(gg(c),o,a)}catch{return!1}return((e,t)=>e instanceof Promise?e.then(t):t(e))(r(u),e=>{try{let{x:t,y:n}=pg(s,l,wh(-e)).toAffine();return!(!cg(n)||t!==c)}catch{return!1}})},l_=(e,t,n)=>c_(e,t,n,Tg),u_=async(e,t,n)=>c_(e,t,n,Eg),d_=ih({keygen:t_,getPublicKey:e_,sign:o_,verify:l_,signAsync:s_,verifyAsync:u_}),f_=()=>{let e=[],t=dg,n=t;for(let r=0;r<33;r++){n=t,e.push(n);for(let r=1;r<128;r++)n=n.add(t),e.push(n);t=n.double()}return e},p_=void 0,m_=(e,t)=>{let n=t.negate();return e?n:t},h_=e=>{let t=p_||=f_(),n=fg,r=dg;for(let i=0;i<33;i++){let a=Number(e&255n);e>>=8n,a>128&&(a-=256,e+=1n);let o=i*128,s=o+Math.abs(a)-1,c=i%2!=0,l=a<0;a===0?r=r.add(m_(c,t[o])):n=n.add(m_(l,t[s]))}if(e!==0n)throw Error(`invalid wnaf`);return{p:n,f:r}},g_=`EVENT`,__=60,v_=Uint8Array.prototype.toHex,y_=typeof v_==`function`?e=>v_.call(e):e=>Array.from(e,e=>e.toString(16).padStart(2,`0`)).join(``),b_=()=>Math.floor(Date.now()/1e3),x_=()=>{let{secretKey:e,publicKey:t}=d_.keygen();return{secretKey:e,pubkey:y_(t)}},S_=e=>{let t=0x811c9dc5;for(let n=0;n<e.length;n++)t=Math.imul(t^e.charCodeAt(n),16777619);return(t>>>0)%1e4+2e4},C_=async(e,t,n)=>{let r={kind:S_(e),tags:[[`x`,e]],created_at:b_(),content:t,pubkey:n.pubkey},i=new Uint8Array(await crypto.subtle.digest(`SHA-256`,xe(V([0,r.pubkey,r.created_at,r.kind,r.tags,r.content]))));return V([g_,{...r,id:y_(i),sig:y_(await d_.signAsync(i,n.secretKey))}])},w_=e=>{throw z(`unreachable: ${String(e)}`)},T_=e=>(e!==null&&clearTimeout(e),null),E_=n(e=>e.socket,e=>{v1(e),e.close?.()}),e1=5,t1=250,n1=6e4,r1=9e5,i1=5333,a1=new Map,o1=new WeakMap,s1=t(),c1=new WeakMap,l1=(e,t)=>`${e}\0${t}`,u1=e=>{let t=a1.get(e);return t?t.signer??=x_():x_()},d1=e=>{let t=o1.get(e);if(!t)return{phase:`healthy`};if(t.phase===`cooldown`&&Date.now()>=t.untilMs){let n={phase:`probation`,lastDelayMs:t.delayMs};return o1.set(e,n),n}return t},f1=e=>{let t=d1(e);switch(t.phase){case`retired`:return r1;case`healthy`:{let t=n1;return o1.set(e,{phase:`cooldown`,delayMs:t,untilMs:Date.now()+t}),t}case`cooldown`:case`probation`:{let n=t.phase===`cooldown`?t.delayMs:t.lastDelayMs,r=Math.min(Math.max(n1,n*2),r1);return o1.set(e,{phase:`cooldown`,delayMs:r,untilMs:Date.now()+r}),r}default:return w_(t)}},p1=e=>{d1(e).phase===`probation`&&o1.set(e,{phase:`healthy`})},m1=e=>{let t=d1(e);return t.phase===`cooldown`?Math.max(0,t.untilMs-Date.now()):0},h1=e=>({nextAnnounceMs:e}),g1={stopAnnouncing:!0},_1=e=>{e.flushWaiters.forEach(e=>e()),e.flushWaiters.clear()},v1=e=>{let t=c1.get(e);t&&(t.flushTimer=T_(t.flushTimer),t.retryTimer=T_(t.retryTimer),t.sync={phase:`unsynced`},_1(t),c1.delete(e))},y1=(e,t,n)=>{let r=c1.get(e);r||(r={subIds:[],topics:new Map,flushTimer:null,flushWaiters:new Set,sync:{phase:`unsynced`},retryTimer:null,retryMs:i1},c1.set(e,r));let i=r.topics.get(t),a=!i;i||(i=new Set,r.topics.set(t,i)),i.add(n),(a||r.sync.phase===`unsynced`)&&x1(e,r)},b1=(e,t,n)=>{let r=c1.get(e);if(!r)return!1;let i=r.topics.get(t);return!i||!i.delete(n)?!1:(i.size>0||(r.topics.delete(t),delete s1.forRelay(e)[t],r.topics.size===0?(r.subIds.forEach(t=>e.send(V([`CLOSE`,t]))),v1(e)):x1(e,r)),!0)},x1=(e,t)=>{t.flushTimer===null&&(t.flushTimer=setTimeout(()=>{t.flushTimer=null;try{C1(e)}finally{_1(t)}},0))},S1=e=>{let t=c1.get(e);return!t||t.flushTimer===null?Promise.resolve():new Promise(e=>{t.flushWaiters.add(e)})},C1=e=>{let t=c1.get(e);if(!t||t.topics.size===0)return;t.flushTimer=T_(t.flushTimer),t.retryTimer=T_(t.retryTimer);let n=[...t.topics.keys()],r=[],i=Math.max(0,b_()-__);for(let e=0;e<n.length;e+=t1)r.push(n.slice(e,e+t1));for(;t.subIds.length>r.length;){let n=t.subIds.pop();n&&e.send(V([`CLOSE`,n]))}let a=new Set,o=Date.now();r.forEach((n,r)=>{let o=t.subIds[r]??=fn(64);a.add(o),e.send(V([`REQ`,o,{kinds:[...new Set(n.map(S_))],since:i,"#x":n}]))}),t.sync={phase:`awaiting-eose`,pendingSubIds:a,requestedAt:o},_1(t)},w1=e=>{let t=c1.get(e);if(t&&t.topics.size>0&&!e.isClosed){if(m1(e)>0){t0(e,!0);return}C1(e),T1(e)}},T1=e=>{Object.entries(s1.forRelay(e)).forEach(([t,{payload:n,getSigner:r}])=>{e0(e,t,n,!0,r)})},E1=(e,t)=>{let n=d1(e);if(n.phase===`retired`||e.isClosed)return t?g1:void 0;let r=n.phase===`cooldown`?Math.max(0,n.untilMs-Date.now()):0;return r>0||e.socket?.readyState!==1?t?h1(Math.max(n1,r)):void 0:null},e0=async(e,t,n,r,i)=>{let a=E1(e,r);if(a!==null)return a;let o=await C_(t,r?V({...H(n),nonce:fn(8)}):n,i()),s=E1(e,r);return s===null?r&&!c1.get(e)?.topics.has(t)?h1(n1):(e.send(o),r?h1(n1):void 0):s},t0=(e,t)=>{let n=c1.get(e);if(!n||n.topics.size===0||e.isClosed||n.retryTimer!==null&&!t)return;let r=t?m1(e):n.retryMs;n.retryMs=Math.min(n.retryMs*2,n1),n.sync.phase===`synced`&&(n.sync={phase:`unsynced`}),n.retryTimer=T_(n.retryTimer),n.retryTimer=setTimeout(()=>{n.retryTimer=null,w1(e)},Math.max(r,i1)),xn(n.retryTimer)},n0=r({init:e=>Ts(e,r0,e1,!0).map(t=>{let n=E_.register(t,()=>{let n=rc(t,t=>{let r=H(t);if(!Array.isArray(r))return;let[i,a,o,s]=r;if(i!==`EVENT`){if(i===`CLOSED`&&!c1.get(n)?.subIds.includes(a))return;let t=`${ve}: relay failure from ${n.url} - `,r=i===`CLOSED`&&typeof o==`string`?o:s,c=i===`OK`&&o===!1,l=(c||i===`CLOSED`)&&r?.startsWith(`rate-limited:`),u=c&&r?.startsWith(`duplicate:`),d=r&&/^(blocked|restricted|auth-required|pow):/.test(r);if(i===`OK`&&o===!0&&p1(n),(c||i===`CLOSED`)&&d&&!(e=>d1(e).phase!==`retired`&&(o1.set(e,{phase:`retired`}),E_.evict(e),v1(e),e.close?.(),!0))(n))return;if(l)f1(n);else if(i===`EOSE`){let e=c1.get(n);if(e&&e.sync.phase===`awaiting-eose`&&e.sync.pendingSubIds.delete(a)&&e.sync.pendingSubIds.size===0){let{requestedAt:t}=e.sync;e.retryTimer=T_(e.retryTimer),e.retryMs=i1,e.sync={phase:`synced`},Date.now()-t>=1e3&&T1(n)}}i===`CLOSED`&&!d&&t0(n,!!l),!u&&e.relayConfig?.warnOnRelayFailure!==!1&&(i===`NOTICE`?console.warn(t+a):(c||i===`CLOSED`)&&console.warn(t+r))}else if(o&&typeof o==`object`&&`content`in o){let e=c1.get(n);if(e?.subIds.includes(a)&&o.tags){let t=o.tags.find(e=>Array.isArray(e)&&e[0]===`x`);if(t?.[1]){let n=t[1];e.topics.get(n)?.forEach(e=>{e(n,o.content)})}}}},()=>w1(n));return n});return E_.lease(n,n.ready)}),subscribeTopic:(e,t,n,r)=>{let i=l1(r.rootTopic,r.selfTopic),a=a1.get(i);a?a.refs+=1:a1.set(i,{refs:1,signer:null});let o=!1,s=(e,t)=>void n(e,t);y1(e,t,s);let c=()=>{if(o)return;o=!0;let n=a1.get(i);n&&(n.refs<=1?a1.delete(i):--n.refs),b1(e,t,s)};return r.kind===`root`?S1(e).then(()=>c):c},publishTopic:(e,t,n,{kind:r,rootTopic:i,selfTopic:a})=>{let o=typeof n==`string`?n:V(n),s=l1(i,a),c=()=>u1(s);return r===`announce`&&c1.get(e)?.topics.has(t)&&(s1.forRelay(e)[t]={payload:o,getSigner:c}),e0(e,t,o,r===`announce`,c)}}),r0=`wss://bucket.coracle.social,wss://fanfares.nostr1.com,wss://no.str.cr,wss://nostr-01.yakihonne.com,wss://nostr-pub.wellorder.net,wss://nostr.azzamo.net,wss://nostr.chaima.info,wss://nostr.data.haus,wss://nostr.hifish.org,wss://nostr.liberty.fans,wss://nostr.overmind.lol,wss://nostr.sathoarder.com,wss://nostrelay.circum.space,wss://relay.angor.io,wss://relay.ditto.pub,wss://relay.dwadziesciajeden.pl,wss://relay.fundstr.me,wss://relay.guggero.org,wss://relay.masize.com,wss://relay.minibolt.info,wss://relay.mostro.network,wss://relay.nostr.com,wss://relay.nostr.net,wss://relay.nostrhub.fr,wss://relay.notoshi.win,wss://relay.primal.net,wss://relay.snort.social,wss://relay.wavlake.com,wss://soloco.nl,wss://yabu.me`.split(`,`),i0=`glimmerkeep-v1`,a0=`ABCDEFGHJKLMNPQRSTUVWXYZ23456789`,o0=e=>e.toUpperCase().replace(/[^A-Z0-9]/g,``).slice(0,6),s0=e=>(typeof e==`string`?e.replace(/[\u0000-\u001f]/g,``).trim().slice(0,16):``)||`Keeper`;function c0(){let e=sessionStorage.getItem(`gk-token`);return e||sessionStorage.setItem(`gk-token`,e=crypto.randomUUID()),e}var l0=class{role;code=``;me=0;state=null;seats=[];opt={mode:0,map:0,diff:1};speed=1;paused=!1;lastTick=performance.now();status=``;onLobby=()=>{};onStart=()=>{};onEvents=()=>{};onChat=()=>{};onStatus=()=>{};onHostLost=()=>{};onSnapshot=()=>{};room=null;act=null;hostId=null;pending=[];queue=[];batch=[];batchHash;acc=0;last=performance.now();worker;asked=0;constructor(e,t,n=``){this.role=e,this.code=n,this.worker=new Worker(URL.createObjectURL(new Blob([`setInterval(()=>postMessage(0),25)`],{type:`text/javascript`}))),this.worker.onmessage=()=>this.pump(),e!==`client`&&(this.seats=[{name:s0(t),token:c0(),peer:null}]),e!==`solo`&&this.connect(s0(t))}connect(e){this.setStatus(this.role===`host`?`Opening the game to friends…`:`Looking for the game…`);let t=this.room=n0({appId:i0,password:`gk-`+this.code,identity:`none`},this.code);this.act=t.makeAction(`m`),t.ready.then(()=>{this.role===`host`&&this.setStatus(`Ready. Share the code.`)},()=>this.setStatus(`Could not reach the matchmaking relays. Check your connection.`)),this.act.onMessage((e,t)=>{e&&typeof e.t==`string`&&(this.role===`host`?this.fromClient(e,t.peerId):this.fromHost(e,t.peerId))}),t.onPeerJoin(({peerId:t})=>{this.role===`client`&&this.send({t:`hi`,name:e,token:c0()},t)}),t.onPeerLeave(({peerId:e})=>{if(this.role===`client`){e===this.hostId&&(this.hostId=null,this.onHostLost());return}let t=this.seats.findIndex(t=>t.peer===e);t<0||(this.state?(this.seats[t].peer=null,this.pending.push({p:t,a:`here`,v:0})):this.seats.splice(t,1),this.lobby())}),t.onError(e=>{e.code===`peer-connect-failed`&&!this.hostId&&this.role===`client`&&this.setStatus(`Found the game, but the network blocked a direct link. Try another network or a phone hotspot.`)})}setStatus(e){this.status=e,this.onStatus(e)}send(e,t){this.act?.send(e,t?{target:t}:void 0)?.catch?.(()=>{})}toAll(e){for(let t of this.seats)t.peer&&this.send(e,t.peer)}fromClient(e,t){let n=this.seats.findIndex(e=>e.peer===t);if(e.t===`hi`){let r=String(e.token).slice(0,64),i=this.seats.findIndex((e,t)=>t>0&&e.token===r);if(i>=0)n=i;else if(n<0){if(this.state||this.seats.length>=6)return this.send({t:`full`,m:this.state?`That game has already started.`:`That game is full.`},t);this.seats.push({name:s0(e.name),token:r,peer:t}),n=this.seats.length-1}this.seats[n].peer=t,this.lobby(),this.state&&(this.pending.push({p:n,a:`here`,v:1}),this.snapshot(t))}else n<0||(e.t===`cmd`&&e.c&&typeof e.c.a==`string`&&e.c.a!==`here`&&e.c.a!==`endless`&&this.pending.length<400?this.pending.push({...e.c,p:n}):e.t===`chat`?this.relayChat(n,e.m):e.t===`resync`&&this.snapshot(t))}snapshot(e){this.flush(),this.send({t:`snap`,s:JSON.stringify(this.state),speed:this.speed,paused:this.paused},e)}lobby(){this.seats.forEach((e,t)=>{e.peer&&this.send({t:`lobby`,seats:this.seats.map((e,t)=>({name:e.name,online:!t||!!e.peer})),you:t,opt:this.opt},e.peer)}),this.onLobby()}setOptions(e){Object.assign(this.opt,e),this.lobby()}start(e=crypto.getRandomValues(new Uint32Array(1))[0]>>>1){if(this.role===`client`)return;let t={seed:e,...this.opt,names:this.seats.map(e=>e.name)};t.names.length<2&&(t.mode=0),this.state=function(e){let t=e.names.length,n={cfg:e,tick:0,rng:e.seed|0,nid:1,wave:0,phase:0,timer:900,lives:C+(t-1)*10,p:e.names.map((e,t)=>{let n=[0,11,11,0,-11,-11][t],r=[13,7,-7,-13,-7,7][t];return{name:e,gold:160,inc:60,lives:C,alive:1,here:1,ready:0,picked:0,luck:0,bench:[],tw:[],en:[],sh:[],sp:[],k:{x:n,z:r,px:n,pz:r,tx:n,tz:r,g:0,ch:0},kills:0,leaks:0,caught:0,place:0}}),wild:[],star:null,over:0,endless:0};return j(n,[]),n}(t),this.pending=[],this.batch=[],this.acc=0,this.last=performance.now(),this.paused=!1,this.toAll({t:`start`,s:JSON.stringify(this.state)}),this.onStart()}toLobby(){this.role!==`client`&&(this.state=null,this.seats=this.seats.filter((e,t)=>!t||e.peer),this.toAll({t:`back`}),this.lobby())}flush(){this.batch.length&&(this.toAll({t:`turn`,c:this.batch,h:this.batchHash}),this.batch=[],this.batchHash=void 0)}setSpeed(e){this.role!==`client`&&(this.speed=e,this.toAll({t:`speed`,v:e,paused:this.paused}))}setPaused(e){this.role!==`client`&&(this.paused=e,this.toAll({t:`speed`,v:this.speed,paused:e}))}fromHost(e,t){if(e.t===`lobby`){if(this.hostId??=t,t!==this.hostId)return;this.seats=e.seats.map(e=>({name:s0(e.name),token:``,peer:e.online?`x`:null})),this.me=e.you|0,this.opt=e.opt,this.setStatus(`Connected.`),this.onLobby()}else{if(e.t===`full`&&!this.hostId)return this.setStatus(String(e.m).slice(0,80));if(t===this.hostId){if(e.t===`start`)this.state=JSON.parse(e.s),this.queue=[],this.paused=!1,this.speed=1,this.onStart();else if(e.t===`snap`){let t=!this.state;this.state=JSON.parse(e.s),this.queue=[],this.speed=e.speed,this.paused=e.paused,t?this.onStart():this.onSnapshot()}else e.t===`turn`?e.c.forEach((t,n)=>this.queue.push({c:t,h:n===e.c.length-1?e.h:void 0})):e.t===`back`?(this.state=null,this.queue=[],this.onLobby()):e.t===`speed`?(this.speed=+e.v||1,this.paused=!!e.paused):e.t===`chat`&&this.onChat(e.i|0,String(e.m).slice(0,140))}}}cmd(e,t={}){this.state&&(this.role===`client`?this.send({t:`cmd`,c:{a:e,...t}},this.hostId):this.pending.push({...t,a:e,p:0}))}chat(e){(e=e.trim().slice(0,140))&&(this.role===`client`?this.send({t:`chat`,m:e},this.hostId):this.relayChat(0,e))}relayChat(e,t){let n=String(t).slice(0,140);this.toAll({t:`chat`,i:e,m:n}),this.onChat(e,n)}continueAlone(){this.role=`solo`,this.room?.leave(),this.room=null,this.act=null,this.queue=[],this.pending=[],this.speed=1,this.paused=!1,this.state.p.forEach((e,t)=>{t!==this.me&&this.pending.push({p:t,a:`here`,v:0})});let e=this.me;this.cmd=(t,n={})=>{this.pending.push({...n,a:t,p:e})}}run(e){let t=[];(function(e,t,n){for(let r of t)me(e,r,n);if(!e.over){if(e.tick++,e.phase===0){let t=e.p.filter(e=>e.alive&&e.here);t.length&&t.every(e=>e.ready)&&(e.timer=Math.min(e.timer,1)),--e.timer<=0&&function(e,t){e.wave++,e.phase=1,e.timer=1600;let n=E(e.cfg.seed,e.wave);for(let t of e.p){if(t.ready=0,!t.alive)continue;let r=e.tick+10;for(let i of n)for(let n=0;n<i.n;n++)t.sp.push({t:r,k:i.k,el:i.el,w:e.wave}),r+=Math.round(i.gap*20)}t.push({e:`wave`,p:-1,w:e.wave})}(e,n)}else if(e.timer--,(e.timer<=0||e.p.every(e=>!e.en.length&&!e.sp.length))&&(function(e,t){e.phase=0,e.timer=440;for(let n=0;n<e.p.length;n++){let r=e.p[n];if(!r.alive)continue;let i=Math.min(60+e.wave*5,Math.floor(r.gold*.05)),a=r.inc+e.wave*5+i;r.gold+=a,t.push({e:`pay`,p:n,n:a,i})}e.wave===40&&!e.endless&&e.cfg.mode===0?(e.over=1,t.push({e:`win`,p:-1})):j(e,t)}(e,n),e.over))return;{let t=(e,t)=>{let n=e.tx-e.x,r=e.tz-e.z,i=Math.sqrt(n*n+r*r);i<=t?(e.x=e.tx,e.z=e.tz):(e.x+=n/i*t,e.z+=r/i*t);let a=Math.sqrt(e.x*e.x+e.z*e.z);if(a<5){if(a<.01)e.x=5;else{let i=e.x/a,o=e.z/a,s=n*-o+r*i<0?-1:1;e.x=i*5-o*t*s,e.z=o*5+i*t*s}}return i<=t};for(let n of e.wild)n.px=n.x,n.pz=n.z,n.by||(n.wait>0?n.wait--:t(n,(n.wary?3.4:1.5)/20)&&(n.wait=30+T(e,90),[n.tx,n.tz]=A(e)));for(let r=0;r<e.p.length;r++){let i=e.p[r],a=i.k;if(a.px=a.x,a.pz=a.z,i.alive){if(a.g){let i=e.wild.find(e=>e.id===a.g);if(!i||i.by&&i.by!==r+1){a.g=0,a.ch=0,n.push({e:`lost`,p:r});continue}let o=i.x-a.x,s=i.z-a.z;a.ch===0&&o*o+s*s>5?(a.tx=i.x,a.tz=i.z,t(a,.425)):(a.ch===0&&(i.by=r+1,n.push({e:`bonding`,p:r,id:i.id})),++a.ch>=40&&te(e,r,i,n))}else t(a,.425);if(e.star){let t=e.star.x-a.x,o=e.star.z-a.z;if(t*t+o*o<2.2){let t=e.star.f,a=e.star.x,o=e.star.z;if(e.star=null,t<35&&i.bench.length<8){let s=m[t<4?2:+(t<15)],c=s[T(e,s.length)];i.bench.push(M(e,c)),n.push({e:`starfound`,p:r,sp:c,x:a,z:o})}else{let t=40+e.wave*9+T(e,30);i.gold+=t,n.push({e:`starfound`,p:r,g:t,x:a,z:o})}}}}}}for(let t=0;t<e.p.length;t++)e.p[t].alive&&de(e,t,n);if(e.cfg.mode===0)e.lives<=0&&(e.over=2,n.push({e:`lose`,p:-1}));else{let t=e.p.filter(e=>e.alive).length,r=e.p.filter(e=>e.alive&&e.lives<=0);for(let i of r){i.alive=0,i.place=t-r.length+1,i.en=[],i.sp=[],i.sh=[];let a=e.wild.find(e=>e.id===i.k.g);a&&(a.by=0),i.k.g=0,n.push({e:`fallen`,p:e.p.indexOf(i)})}let i=e.p.filter(e=>e.alive);r.length&&i.length<=1&&(i[0]&&(i[0].place=1),e.over=3,n.push({e:`rivalend`,p:-1}))}}})(this.state,e,t),this.lastTick=performance.now(),t.length&&this.onEvents(t)}pump(){let e=performance.now(),t=Math.min(2,(e-this.last)/1e3);if(this.last=e,this.state){if(this.role===`client`){this.acc=Math.min(4,this.acc+t*20*this.speed);let n=Math.floor(this.acc);for(this.acc-=n,this.queue.length>8*this.speed&&(n=Math.min(400,Math.max(n,Math.ceil(this.queue.length/4))));n-->0&&this.queue.length;){let t=this.queue.shift();this.run(t.c),t.h!==void 0&&t.h!==he(this.state)&&e-this.asked>3e3&&(this.asked=e,console.warn(`out of sync, asking for a fresh copy`),this.send({t:`resync`},this.hostId))}}else if(!this.paused||this.pending.length&&this.state.over)for(this.acc+=t*20*this.speed;this.acc>=1;){this.acc--;let e=this.pending;this.pending=[],this.run(e),this.role===`host`&&(this.batch.push(e),this.state.tick%100==0&&(this.batchHash=he(this.state)),this.batch.length>=2||this.batchHash!==void 0)&&this.flush()}}}close(){this.worker.terminate(),this.room?.leave(),this.room=null,this.state=null}},u0=1e3,d0=1001,f0=1002,p0=1003,m0=1004,h0=1005,g0=1006,_0=1007,v0=1008,y0=1009,b0=1010,x0=1011,S0=1012,C0=1013,w0=1014,T0=1015,E0=1016,ev=1017,tv=1018,nv=1020,rv=35902,iv=35899,av=1021,ov=1022,sv=1023,cv=1026,lv=1027,uv=1028,dv=1029,fv=1030,pv=1031,mv=1033,hv=33776,gv=33777,_v=33778,vv=33779,yv=35840,bv=35841,xv=35842,Sv=35843,Cv=36196,wv=37492,Tv=37496,Ev=37488,ey=37489,ty=37490,ny=37491,ry=37808,iy=37809,ay=37810,oy=37811,sy=37812,cy=37813,ly=37814,uy=37815,dy=37816,fy=37817,py=37818,my=37819,hy=37820,gy=37821,_y=36492,vy=36494,yy=36495,by=36283,xy=36284,Sy=36285,Cy=36286,wy=2300,Ty=2301,Ey=2302,e2=2303,t2=2400,n2=2401,r2=2402,i2=3200,a2=3201,o2=`srgb`,s2=`srgb-linear`,c2=`linear`,l2=`srgb`,u2=7680,d2=35044,f2=35048,p2=2e3;function m2(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var h2={};function g2(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function _2(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function q(...e){e=_2(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function J(...e){e=_2(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function v2(...e){let t=e.join(` `);t in h2||(h2[t]=!0,q(...e))}var y2={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},b2=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},x2=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),S2=1234567,C2=Math.PI/180,w2=180/Math.PI;function T2(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(x2[e&255]+x2[e>>8&255]+x2[e>>16&255]+x2[e>>24&255]+`-`+x2[t&255]+x2[t>>8&255]+`-`+x2[t>>16&15|64]+x2[t>>24&255]+`-`+x2[n&63|128]+x2[n>>8&255]+`-`+x2[n>>16&255]+x2[n>>24&255]+x2[r&255]+x2[r>>8&255]+x2[r>>16&255]+x2[r>>24&255]).toLowerCase()}function E2(e,t,n){return Math.max(t,Math.min(n,e))}function e4(e,t){return(e%t+t)%t}function t4(e,t,n){return(1-n)*e+n*t}function n4(e){return 2**Math.floor(Math.log2(e))}function r4(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function i4(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=r4(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function a4(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=r4(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var o4={DEG2RAD:C2,RAD2DEG:w2,generateUUID:T2,clamp:E2,euclideanModulo:e4,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:t4,damp:function(e,t,n,r){return t4(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(e4(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(S2=e);let t=S2+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*C2},radToDeg:function(e){return e*w2},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:n4,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:q(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:a4,denormalize:i4},Y=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=E2(this.x,e.x,t.x),this.y=E2(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=E2(this.x,e,t),this.y=E2(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(E2(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(E2(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},s4=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:q(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(E2(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},X=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(l4.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(l4.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=E2(this.x,e.x,t.x),this.y=E2(this.y,e.y,t.y),this.z=E2(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=E2(this.x,e,t),this.y=E2(this.y,e,t),this.z=E2(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(E2(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return c4.copy(this).projectOnVector(e),this.sub(c4)}reflect(e){return this.sub(c4.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(E2(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},c4=new X,l4=new s4,u4=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return v2(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(d4.makeScale(e,t)),this}rotate(e){return v2(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(d4.makeRotation(-e)),this}translate(e,t){return v2(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(d4.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},d4=new u4,f4=new u4().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),p4=new u4().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),m4=function(){let e={enabled:!0,workingColorSpace:s2,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=h4(e.r),e.g=h4(e.g),e.b=h4(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=g4(e.r),e.g=g4(e.g),e.b=g4(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?c2:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[s2]:{primaries:t,whitePoint:r,transfer:c2,toXYZ:f4,fromXYZ:p4,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:o2},outputColorSpaceConfig:{drawingBufferColorSpace:o2}},[o2]:{primaries:t,whitePoint:r,transfer:l2,toXYZ:f4,fromXYZ:p4,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:o2}}}),e}();function h4(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function g4(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var _4,v4=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{_4===void 0&&(_4=m2(`canvas`)),_4.width=e.width,_4.height=e.height;let t=_4.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=_4}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=m2(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=h4(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(h4(t[e]/255)*255):t[e]=h4(t[e]);return{data:t,width:e.width,height:e.height}}return q(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},y4=0,b4=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:y4++}),this.uuid=T2(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(x4(r[t].image)):e.push(x4(r[t]))}else e=x4(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function x4(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?v4.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(q(`Texture: Unable to serialize Texture.`),{})}var S4=0,C4=new X,w4=class e extends b2{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=d0,i=d0,a=g0,o=v0,s=sv,c=y0,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:S4++}),this.uuid=T2(),this.name=``,this.source=new b4(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new Y(0,0),this.repeat=new Y(1,1),this.center=new Y(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new u4,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(C4).x}get height(){return this.source.getSize(C4).y}get depth(){return this.source.getSize(C4).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){q(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?q(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case u0:e.x-=Math.floor(e.x);break;case d0:e.x=e.x<0?0:1;break;case f0:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case u0:e.y-=Math.floor(e.y);break;case d0:e.y=e.y<0?0:1;break;case f0:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};w4.DEFAULT_IMAGE=null,w4.DEFAULT_MAPPING=300,w4.DEFAULT_ANISOTROPY=1;var T4=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=E2(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=E2(this.x,e.x,t.x),this.y=E2(this.y,e.y,t.y),this.z=E2(this.z,e.z,t.z),this.w=E2(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=E2(this.x,e,t),this.y=E2(this.y,e,t),this.z=E2(this.z,e,t),this.w=E2(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(E2(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},E4=class extends b2{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:g0,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new T4(0,0,e,t),this.scissorTest=!1,this.viewport=new T4(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new w4({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:g0,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new b4(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},e3=class extends E4{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},t3=class extends w4{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=p0,this.minFilter=p0,this.wrapR=d0,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},n3=class extends w4{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=p0,this.minFilter=p0,this.wrapR=d0,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},r3=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/i3.setFromMatrixColumn(e,0).length(),i=1/i3.setFromMatrixColumn(e,1).length(),a=1/i3.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(o3,e,s3)}lookAt(e,t,n){let r=this.elements;return u3.subVectors(e,t),u3.lengthSq()===0&&(u3.z=1),u3.normalize(),c3.crossVectors(n,u3),c3.lengthSq()===0&&(Math.abs(n.z)===1?u3.x+=1e-4:u3.z+=1e-4,u3.normalize(),c3.crossVectors(n,u3)),c3.normalize(),l3.crossVectors(u3,c3),r[0]=c3.x,r[4]=l3.x,r[8]=u3.x,r[1]=c3.y,r[5]=l3.y,r[9]=u3.y,r[2]=c3.z,r[6]=l3.z,r[10]=u3.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],ee=r[7],te=r[11],ne=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*ee,i[8]=a*C+o*D+s*j+c*te,i[12]=a*w+o*O+s*M+c*ne,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*ee,i[9]=l*C+u*D+d*j+f*te,i[13]=l*w+u*O+d*M+f*ne,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*ee,i[10]=p*C+m*D+h*j+g*te,i[14]=p*w+m*O+h*M+g*ne,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*ee,i[11]=_*C+v*D+y*j+b*te,i[15]=_*w+v*O+y*M+b*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=i3.set(r[0],r[1],r[2]).length(),o=i3.set(r[4],r[5],r[6]).length(),s=i3.set(r[8],r[9],r[10]).length();i<0&&(a=-a),a3.copy(this);let c=1/a,l=1/o,u=1/s;return a3.elements[0]*=c,a3.elements[1]*=c,a3.elements[2]*=c,a3.elements[4]*=l,a3.elements[5]*=l,a3.elements[6]*=l,a3.elements[8]*=u,a3.elements[9]*=u,a3.elements[10]*=u,t.setFromRotationMatrix(a3),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=p2,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=p2,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},i3=new X,a3=new r3,o3=new X(0,0,0),s3=new X(1,1,1),c3=new X,l3=new X,u3=new X,d3=new r3,f3=new s4,p3=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(E2(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-E2(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(E2(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-E2(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(E2(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-E2(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:q(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return d3.makeRotationFromQuaternion(e),this.setFromRotationMatrix(d3,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return f3.setFromEuler(this),this.setFromQuaternion(f3,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};p3.DEFAULT_ORDER=`XYZ`;var m3=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},h3=0,g3=new X,_3=new s4,v3=new r3,y3=new X,b3=new X,x3=new X,S3=new s4,C3=new X(1,0,0),w3=new X(0,1,0),T3=new X(0,0,1),E3={type:`added`},e6={type:`removed`},t6={type:`childadded`,child:null},n6={type:`childremoved`,child:null},r6=!0,i6=!0,a6=class e extends b2{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:h3++}),this.uuid=T2(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new X,n=new p3,r=new s4,i=new X(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new r3},normalMatrix:{value:new u4}}),this.matrix=new r3,this.matrixWorld=new r3,this.matrixAutoUpdate=r6,this.matrixWorldAutoUpdate=i6,this.matrixWorldNeedsUpdate=!1,this.layers=new m3,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return _3.setFromAxisAngle(e,t),this.quaternion.multiply(_3),this}rotateOnWorldAxis(e,t){return _3.setFromAxisAngle(e,t),this.quaternion.premultiply(_3),this}rotateX(e){return this.rotateOnAxis(C3,e)}rotateY(e){return this.rotateOnAxis(w3,e)}rotateZ(e){return this.rotateOnAxis(T3,e)}translateOnAxis(e,t){return g3.copy(e).applyQuaternion(this.quaternion),this.position.add(g3.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(C3,e)}translateY(e){return this.translateOnAxis(w3,e)}translateZ(e){return this.translateOnAxis(T3,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(v3.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?y3.copy(e):y3.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),b3.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?v3.lookAt(b3,y3,this.up):v3.lookAt(y3,b3,this.up),this.quaternion.setFromRotationMatrix(v3),r&&(v3.extractRotation(r.matrixWorld),_3.setFromRotationMatrix(v3),this.quaternion.premultiply(_3.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?J(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(E3),t6.child=e,this.dispatchEvent(t6),t6.child=null):J(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(e6),n6.child=e,this.dispatchEvent(n6),n6.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),v3.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),v3.multiply(e.parent.matrixWorld)),e.applyMatrix4(v3),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(E3),t6.child=e,this.dispatchEvent(t6),t6.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(b3,e,x3),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(b3,S3,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return v2(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),r6}static set DEFAULT_MATRIX_AUTO_UPDATE(e){v2(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),r6=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return v2(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),i6}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){v2(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),i6=e}};a6.DEFAULT_UP=new X(0,1,0);var o6=class extends a6{constructor(){super(),this.isGroup=!0,this.type=`Group`}},s6={type:`move`},c6=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new o6,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new o6,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new o6,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(s6)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new o6;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},l6={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},u6={h:0,s:0,l:0},d6={h:0,s:0,l:0};function f6(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var p6=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=o2){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,m4.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=m4.workingColorSpace){return this.r=e,this.g=t,this.b=n,m4.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=m4.workingColorSpace){if(e=e4(e,1),t=E2(t,0,1),n=E2(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=f6(i,r,e+1/3),this.g=f6(i,r,e),this.b=f6(i,r,e-1/3)}return m4.colorSpaceToWorking(this,r),this}setStyle(e,t=o2){function n(t){t!==void 0&&parseFloat(t)<1&&q(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:q(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);q(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=o2){let n=l6[e.toLowerCase()];return n===void 0?q(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=h4(e.r),this.g=h4(e.g),this.b=h4(e.b),this}copyLinearToSRGB(e){return this.r=g4(e.r),this.g=g4(e.g),this.b=g4(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=o2){return m4.workingToColorSpace(m6.copy(this),e),Math.round(E2(m6.r*255,0,255))*65536+Math.round(E2(m6.g*255,0,255))*256+Math.round(E2(m6.b*255,0,255))}getHexString(e=o2){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=m4.workingColorSpace){m4.workingToColorSpace(m6.copy(this),t);let n=m6.r,r=m6.g,i=m6.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=m4.workingColorSpace){return m4.workingToColorSpace(m6.copy(this),t),e.r=m6.r,e.g=m6.g,e.b=m6.b,e}getStyle(e=o2){m4.workingToColorSpace(m6.copy(this),e);let t=m6.r,n=m6.g,r=m6.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(u6),this.setHSL(u6.h+e,u6.s+t,u6.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(u6),e.getHSL(d6),u6.s===0&&(u6.h=d6.h),d6.s===0&&(d6.h=u6.h);let n=t4(u6.h,d6.h,t),r=t4(u6.s,d6.s,t),i=t4(u6.l,d6.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},m6=new p6;p6.NAMES=l6;var h6=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new p6(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},g6=class extends a6{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new p3,this.environmentIntensity=1,this.environmentRotation=new p3,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},_6=new X,v6=new X,y6=new X,b6=new X,x6=new X,S6=new X,C6=new X,w6=new X,T6=new X,E6=new X,eb=new T4,tb=new T4,nb=new T4,rb=class e{constructor(e=new X,t=new X,n=new X){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),_6.subVectors(e,t),r.cross(_6);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){_6.subVectors(r,t),v6.subVectors(n,t),y6.subVectors(e,t);let a=_6.dot(_6),o=_6.dot(v6),s=_6.dot(y6),c=v6.dot(v6),l=v6.dot(y6),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,b6)!==null&&b6.x>=0&&b6.y>=0&&b6.x+b6.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,b6)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,b6.x),s.addScaledVector(a,b6.y),s.addScaledVector(o,b6.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return eb.setScalar(0),tb.setScalar(0),nb.setScalar(0),eb.fromBufferAttribute(e,t),tb.fromBufferAttribute(e,n),nb.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(eb,i.x),a.addScaledVector(tb,i.y),a.addScaledVector(nb,i.z),a}static isFrontFacing(e,t,n,r){return _6.subVectors(n,t),v6.subVectors(e,t),_6.cross(v6).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _6.subVectors(this.c,this.b),v6.subVectors(this.a,this.b),_6.cross(v6).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;x6.subVectors(r,n),S6.subVectors(i,n),w6.subVectors(e,n);let s=x6.dot(w6),c=S6.dot(w6);if(s<=0&&c<=0)return t.copy(n);T6.subVectors(e,r);let l=x6.dot(T6),u=S6.dot(T6);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(x6,a);E6.subVectors(e,i);let f=x6.dot(E6),p=S6.dot(E6);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(S6,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return C6.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(C6,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(x6,a).addScaledVector(S6,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ib=class{constructor(e=new X(1/0,1/0,1/0),t=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ob.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ob.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ob.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ob):ob.fromBufferAttribute(r,t),ob.applyMatrix4(e.matrixWorld),this.expandByPoint(ob);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),sb.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),sb.copy(e.boundingBox)),sb.applyMatrix4(e.matrixWorld),this.union(sb)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,ob),ob.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(mb),hb.subVectors(this.max,mb),cb.subVectors(e.a,mb),lb.subVectors(e.b,mb),ub.subVectors(e.c,mb),!yb(vb,cb,lb,ub,hb)))return!1;db.subVectors(lb,cb),fb.subVectors(ub,lb),pb.subVectors(cb,ub);let t=[0,-db.z,db.y,0,-fb.z,fb.y,0,-pb.z,pb.y,db.z,0,-db.x,fb.z,0,-fb.x,pb.z,0,-pb.x,-db.y,db.x,0,-fb.y,fb.x,0,-pb.y,pb.x,0];return yb(t,cb,lb,ub,hb)?(gb.crossVectors(db,fb),t=[gb.x,gb.y,gb.z],yb(t,cb,lb,ub,hb)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ob).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ob).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ab[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ab[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ab[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ab[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ab[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ab[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ab[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ab[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ab)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ab=[new X,new X,new X,new X,new X,new X,new X,new X],ob=new X,sb=new ib,cb=new X,lb=new X,ub=new X,db=new X,fb=new X,pb=new X,mb=new X,hb=new X,gb=new X,_b=new X,vb=[1,0,0,0,1,0,0,0,1];function yb(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){_b.fromArray(e,a);let o=i.x*Math.abs(_b.x)+i.y*Math.abs(_b.y)+i.z*Math.abs(_b.z),s=t.dot(_b),c=n.dot(_b),l=r.dot(_b);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var bb=new X,xb=new Y,Sb=0,Cb=class extends b2{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Sb++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=d2,this.updateRanges=[],this.gpuType=T0,this.version=0,this._normalizationScale=e===void 0?void 0:r4(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)xb.fromBufferAttribute(this,t),xb.applyMatrix3(e),this.setXY(t,xb.x,xb.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)bb.fromBufferAttribute(this,t),bb.applyMatrix3(e),this.setXYZ(t,bb.x,bb.y,bb.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)bb.fromBufferAttribute(this,t),bb.applyMatrix4(e),this.setXYZ(t,bb.x,bb.y,bb.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)bb.fromBufferAttribute(this,t),bb.applyNormalMatrix(e),this.setXYZ(t,bb.x,bb.y,bb.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)bb.fromBufferAttribute(this,t),bb.transformDirection(e),this.setXYZ(t,bb.x,bb.y,bb.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?i4(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?a4(e,this.array):Math.round(e*t)}},wb=class extends Cb{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Tb=class extends Cb{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Eb=class extends Cb{constructor(e,t,n){super(new Float32Array(e),t,n)}},e8=new ib,t8=new X,n8=new X,r8=class{constructor(e=new X,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?e8.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;t8.subVectors(e,this.center);let t=t8.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(t8,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(n8.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(t8.copy(e.center).add(n8)),this.expandByPoint(t8.copy(e.center).sub(n8)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},i8=0,a8=new r3,o8=new a6,s8=new X,c8=new ib,l8=new ib,u8=new X,d8=new X,f8=new X,p8=class e extends b2{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:i8++}),this.uuid=T2(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?Tb:wb)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new u4().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return a8.makeRotationFromQuaternion(e),this.applyMatrix4(a8),this}rotateX(e){return a8.makeRotationX(e),this.applyMatrix4(a8),this}rotateY(e){return a8.makeRotationY(e),this.applyMatrix4(a8),this}rotateZ(e){return a8.makeRotationZ(e),this.applyMatrix4(a8),this}translate(e,t,n){return a8.makeTranslation(e,t,n),this.applyMatrix4(a8),this}scale(e,t,n){return a8.makeScale(e,t,n),this.applyMatrix4(a8),this}lookAt(e){return o8.lookAt(e),o8.updateMatrix(),this.applyMatrix4(o8.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(s8).negate(),this.translate(s8.x,s8.y,s8.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new Eb(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&q(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ib);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)J(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];c8.setFromBufferAttribute(n),this.morphTargetsRelative?(d8.addVectors(this.boundingBox.min,c8.min),f8.addVectors(this.boundingBox.max,c8.max),this.boundingBox.expandByPoint(d8),this.boundingBox.expandByPoint(f8)):(this.boundingBox.expandByPoint(c8.min),this.boundingBox.expandByPoint(c8.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&J(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new r8);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)J(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new X,1/0);else if(e){let n=this.boundingSphere.center;if(c8.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];l8.setFromBufferAttribute(n),this.morphTargetsRelative?(d8.addVectors(c8.min,l8.min),f8.addVectors(c8.max,l8.max),c8.expandByPoint(d8),c8.expandByPoint(f8)):(c8.expandByPoint(l8.min),c8.expandByPoint(l8.max))}c8.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)u8.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(u8));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)u8.fromBufferAttribute(a,t),o&&(s8.fromBufferAttribute(e,t),u8.add(s8)),r=Math.max(r,n.distanceToSquared(u8))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&J(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){J(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Cb(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new X,s[e]=new X;let l=new X,u=new X,d=new X,f=new Y,p=new Y,m=new Y,h=new X,g=new X;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new X,b=new X,x=new X,S=new X;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Cb(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new X,i=new X,a=new X,o=new X,s=new X,c=new X,l=new X,u=new X;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)u8.fromBufferAttribute(e,t),u8.normalize(),e.setXYZ(t,u8.x,u8.y,u8.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Cb(a,r,i)}if(this.index===null)return q(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},m8=new X,h8=new X,g8=new u4,_8=class{constructor(e=new X(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=m8.subVectors(n,t).cross(h8.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(m8),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||g8.getNormalMatrix(e),r=this.coplanarPoint(m8).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},v8=0,y8=class extends b2{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:v8++}),this.uuid=T2(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new p6(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=u2,this.stencilZFail=u2,this.stencilZPass=u2,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){q(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?q(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new p6().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new _8().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new Y().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Y().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},b8=new X,x8=new X,S8=new X,C8=new X,w8=class{constructor(e=new X,t=new X(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,b8)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=b8.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(b8.copy(this.origin).addScaledVector(this.direction,t),b8.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){x8.copy(e).add(t).multiplyScalar(.5),S8.copy(t).sub(e).normalize(),C8.copy(this.origin).sub(x8);let i=e.distanceTo(t)*.5,a=-this.direction.dot(S8),o=C8.dot(this.direction),s=-C8.dot(S8),c=C8.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(x8).addScaledVector(S8,d),f}intersectSphere(e,t){if(e.radius<0)return null;b8.subVectors(e.center,this.origin);let n=b8.dot(this.direction),r=b8.dot(b8)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,b8)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let ee=S/w,te=C/w,ne=1/w,re=T-ee*D,ie=E-te*D,ae=O-ee*A,oe=k-te*A,se=j-ee*N,P=M-te*N,F=se*oe-P*ae,ce=re*P-ie*se,le=ae*ie-oe*re;if(r){if(F<0||ce<0||le<0)return null}else if((F<0||ce<0||le<0)&&(F>0||ce>0||le>0))return null;let ue=F+ce+le;if(ue===0)return null;let de=ne*(F*D+ce*A+le*N);return(ue>0?de<0:de>0)?null:this.at(de/ue,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},T8=class extends y8{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new p6(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new p3,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},E8=new r3,ex=new w8,tx=new r8,nx=new X,rx=new X,ix=new X,ax=new X,ox=new X,sx=new X,cx=new X,lx=new Y,ux=new Y,dx=new Y,fx=new T4,px=new T4,mx=new X,hx=new X,gx=class extends a6{constructor(e=new p8,t=new T8){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){px.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(fx.fromBufferAttribute(a[e],t),o?px.addScaledVector(fx,r):px.addScaledVector(fx.sub(n),r))}n.add(px)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),tx.copy(n.boundingSphere),tx.applyMatrix4(i),ex.copy(e.ray).recast(e.near),tx.containsPoint(ex.origin)===!1&&(ex.intersectSphere(tx,nx)===null||ex.origin.distanceToSquared(nx)>(e.far-e.near)**2)||(E8.copy(i).invert(),ex.copy(e.ray).applyMatrix4(E8),(n.boundingBox===null||ex.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ex)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=_x(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=_x(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=_x(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=_x(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function _x(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,rx),e.getVertexAttribute(`position`,c,ix),e.getVertexAttribute(`position`,l,ax);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;hx.copy(s),hx.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(hx);return c<n.near||c>n.far?null:{distance:c,point:hx.clone(),object:e}}(e,t,n,r,rx,ix,ax,mx);if(u){let t=new X;rb.getBarycoord(mx,rx,ix,ax,t),i&&(e.getVertexAttribute(`uv`,s,lx),e.getVertexAttribute(`uv`,c,ux),e.getVertexAttribute(`uv`,l,dx),u.uv=new Y().addScaledVector(lx,t.x).addScaledVector(ux,t.y).addScaledVector(dx,t.z)),a&&(e.getVertexAttribute(`uv1`,s,lx),e.getVertexAttribute(`uv1`,c,ux),e.getVertexAttribute(`uv1`,l,dx),u.uv1=new Y().addScaledVector(lx,t.x).addScaledVector(ux,t.y).addScaledVector(dx,t.z)),o&&(e.getVertexAttribute(`normal`,s,ox),e.getVertexAttribute(`normal`,c,sx),e.getVertexAttribute(`normal`,l,cx),u.normal=new X().addScaledVector(ox,t.x).addScaledVector(sx,t.y).addScaledVector(cx,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new X,materialIndex:0};rb.getNormal(rx,ix,ax,n.normal),u.face=n,u.barycoord=t}return u}var vx=class extends w4{constructor(e=null,t=1,n=1,r,i,a,o,s,c=p0,l=p0,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},yx=class extends Cb{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},bx=new r3,xx=new r3,Sx=[],Cx=new ib,wx=new r3,Tx=new gx,Ex=new r8,e5=class extends gx{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new yx(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,wx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ib),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,bx),Cx.copy(e.boundingBox).applyMatrix4(bx),this.boundingBox.union(Cx)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new r8),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,bx),Ex.copy(e.boundingSphere).applyMatrix4(bx),this.boundingSphere.union(Ex)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Tx.geometry=this.geometry,Tx.material=this.material,Tx.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ex.copy(this.boundingSphere),Ex.applyMatrix4(n),e.ray.intersectsSphere(Ex)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,bx),xx.multiplyMatrices(n,bx),Tx.matrixWorld=xx,Tx.raycast(e,Sx);for(let e=0,n=Sx.length;e<n;e++){let n=Sx[e];n.instanceId=i,n.object=this,t.push(n)}Sx.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new yx(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new vx(new Float32Array(r*this.count),r,this.count,uv,T0));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},t5=new r8,n5=new Y(.5,.5),r5=new X,i5=class{constructor(e=new _8,t=new _8,n=new _8,r=new _8,i=new _8,a=new _8){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=p2,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),t5.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),t5.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(t5)}intersectsSprite(e){return t5.center.set(0,0,0),t5.radius=.7071067811865476+n5.distanceTo(e.center),t5.applyMatrix4(e.matrixWorld),this.intersectsSphere(t5)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(r5.x=r.normal.x>0?e.max.x:e.min.x,r5.y=r.normal.y>0?e.max.y:e.min.y,r5.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(r5)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},a5=new r3,o5=class e{constructor(){this.coordinateSystem=p2,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];a5.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new i5),n[e].setFromProjectionMatrix(a5,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new i5),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},s5=class extends w4{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},c5=class extends w4{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},l5=class extends w4{constructor(e,t,n=w0,r,i,a,o=p0,s=p0,c,l=cv,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new b4(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},u5=class extends l5{constructor(e,t=w0,n=301,r,i,a=p0,o=p0,s,c=cv){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},d5=class extends w4{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},f5=class e extends p8{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new Eb(c,3)),this.setAttribute(`normal`,new Eb(l,3)),this.setAttribute(`uv`,new Eb(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new X;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},p5=class e extends p8{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new X,l=new Y;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new Eb(a,3)),this.setAttribute(`normal`,new Eb(o,3)),this.setAttribute(`uv`,new Eb(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},m5=class e extends p8{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new X,_=new X,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new Eb(u,3)),this.setAttribute(`normal`,new Eb(d,3)),this.setAttribute(`uv`,new Eb(f,2));function _(n){let i=p,a=new Y,m=new X,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},h5=class e extends m5{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},g5=class e extends p8{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new X,r=new X,i=new X;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new X;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new X;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new X,t=new X,n=new X,r=new X,o=new Y,s=new Y,c=new Y;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new Eb(i,3)),this.setAttribute(`normal`,new Eb(i.slice(),3)),this.setAttribute(`uv`,new Eb(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},_5=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){q(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new Y:new X);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new X,r=[],i=[],a=[],o=new X,s=new r3;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new X)}i[0]=new X,a[0]=new X;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(E2(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(E2(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},v5=class extends _5{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new Y){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},y5=class extends v5{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function b5(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var x5=new X,S5=new X,C5=new b5,w5=new b5,T5=new b5,E5=class extends _5{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new X){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(S5.subVectors(n[0],n[1]).add(n[0]),s=S5);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(x5.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=x5),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),C5.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),w5.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),T5.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(C5.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),w5.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),T5.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(C5.calc(o),w5.calc(o),T5.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new X().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function e7(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function t7(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+2*(1-e)*e*n+e*e*r}function n7(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var r7=class extends _5{constructor(e=new Y,t=new Y,n=new Y,r=new Y){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Y){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(n7(e,n.x,r.x,i.x,a.x),n7(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},i7=class extends _5{constructor(e=new X,t=new X,n=new X,r=new X){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new X){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(n7(e,n.x,r.x,i.x,a.x),n7(e,n.y,r.y,i.y,a.y),n7(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},a7=class extends _5{constructor(e=new Y,t=new Y){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new Y){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Y){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},o7=class extends _5{constructor(e=new X,t=new X){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new X){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new X){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},s7=class extends _5{constructor(e=new Y,t=new Y,n=new Y){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Y){let n=this.v0,r=this.v1,i=this.v2;return t.set(t7(e,n.x,r.x,i.x),t7(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},c7=class extends _5{constructor(e=new X,t=new X,n=new X){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new X){let n=this.v0,r=this.v1,i=this.v2;return t.set(t7(e,n.x,r.x,i.x),t7(e,n.y,r.y,i.y),t7(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},l7=Object.freeze({__proto__:null,ArcCurve:y5,CatmullRomCurve3:E5,CubicBezierCurve:r7,CubicBezierCurve3:i7,EllipseCurve:v5,LineCurve:a7,LineCurve3:o7,QuadraticBezierCurve:s7,QuadraticBezierCurve3:c7,SplineCurve:class extends _5{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new Y){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(e7(a,o.x,s.x,c.x,l.x),e7(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new Y().fromArray(n))}return this}}}),u7=class e extends g5{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},d7=class e extends p8{constructor(e=[new Y(0,-.5),new Y(.5,0),new Y(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=E2(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new X,d=new Y,f=new X,p=new X,m=new X,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r+e.length,o=r+e.length+1,s=r+1;i.push(r,a,s),i.push(o,s,a)}this.setIndex(i),this.setAttribute(`position`,new Eb(a,3)),this.setAttribute(`uv`,new Eb(o,2)),this.setAttribute(`normal`,new Eb(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},f7=class e extends p8{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new Eb(p,3)),this.setAttribute(`normal`,new Eb(m,3)),this.setAttribute(`uv`,new Eb(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},p7=class e extends p8{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new X,d=new X,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new Eb(p,3)),this.setAttribute(`normal`,new Eb(m,3)),this.setAttribute(`uv`,new Eb(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},m7=class e extends p8{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new X,f=new X,p=new X;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new Eb(c,3)),this.setAttribute(`normal`,new Eb(l,3)),this.setAttribute(`uv`,new Eb(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},h7=class e extends p8{constructor(e=new c7(new X(-1,-1,0),new X(-1,1,0),new X(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new X,s=new X,c=new Y,l=new X,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),function(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}()})(),this.setIndex(p),this.setAttribute(`position`,new Eb(u,3)),this.setAttribute(`normal`,new Eb(d,3)),this.setAttribute(`uv`,new Eb(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new l7[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function g7(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(v7(i))i.isRenderTargetTexture?(q(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(v7(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function _7(e){let t={};for(let n=0;n<e.length;n++){let r=g7(e[n]);for(let e in r)t[e]=r[e]}return t}function v7(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function y7(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:m4.workingColorSpace}var b7={clone:g7,merge:_7},x7=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,S7=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,C7=class extends y8{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=x7,this.fragmentShader=S7,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=g7(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new p6().setHex(r.value);break;case`v2`:this.uniforms[n].value=new Y().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new X().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new T4().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new u4().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new r3().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},w7=class extends C7{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},T7=class extends y8{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new p6(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new p6(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Y(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new p3,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},E7=class extends y8{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=i2,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},e9=class extends y8{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function t9(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function n9(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var r9=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},i9=class extends r9{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:t2,endingEnd:t2}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case n2:i=e,o=2*t-n;break;case r2:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case n2:a=e,s=2*n-t;break;case r2:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},a9=class extends r9{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},o9=class extends r9{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},s9=class extends r9{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=u9(n,t,g,y,r);i[p]=c9(x,o,_,b,m)}return i}};function c9(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function l9(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function u9(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=c9(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=l9(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var d9=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=t9(t,this.TimeBufferType),this.values=t9(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:t9(e.times,Array),values:t9(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),n9(e.settings)&&(n.settings={inTangents:t9(e.settings.inTangents,Array),outTangents:t9(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new o9(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new a9(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new i9(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new s9(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case wy:t=this.InterpolantFactoryMethodDiscrete;break;case Ty:t=this.InterpolantFactoryMethodLinear;break;case Ey:t=this.InterpolantFactoryMethodSmooth;break;case e2:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return q(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return wy;case this.InterpolantFactoryMethodLinear:return Ty;case this.InterpolantFactoryMethodSmooth:return Ey;case this.InterpolantFactoryMethodBezier:return e2}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;n9(this.settings)&&(f9(this.settings.inTangents,e),f9(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;n9(this.settings)&&(p9(this.settings.inTangents,e),p9(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(J(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(J(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){J(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){J(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){J(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Ey,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n9(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function f9(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function p9(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}d9.prototype.ValueTypeName=``,d9.prototype.TimeBufferType=Float32Array,d9.prototype.ValueBufferType=Float32Array,d9.prototype.DefaultInterpolation=Ty;var m9=class extends d9{constructor(e,t,n){super(e,t,n)}};m9.prototype.ValueTypeName=`bool`,m9.prototype.ValueBufferType=Array,m9.prototype.DefaultInterpolation=wy,m9.prototype.InterpolantFactoryMethodLinear=void 0,m9.prototype.InterpolantFactoryMethodSmooth=void 0;var h9=class extends d9{constructor(e,t,n,r){super(e,t,n,r)}};h9.prototype.ValueTypeName=`color`;var g9=class extends d9{constructor(e,t,n,r){super(e,t,n,r)}};g9.prototype.ValueTypeName=`number`;var _9=class extends r9{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)s4.slerpFlat(i,0,a,c-o,a,c,s);return i}},v9=class extends d9{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new _9(this.times,this.values,this.getValueSize(),e)}};v9.prototype.ValueTypeName=`quaternion`,v9.prototype.InterpolantFactoryMethodSmooth=void 0;var y9=class extends d9{constructor(e,t,n){super(e,t,n)}};y9.prototype.ValueTypeName=`string`,y9.prototype.ValueBufferType=Array,y9.prototype.DefaultInterpolation=wy,y9.prototype.InterpolantFactoryMethodLinear=void 0,y9.prototype.InterpolantFactoryMethodSmooth=void 0;var b9=class extends d9{constructor(e,t,n,r){super(e,t,n,r)}};b9.prototype.ValueTypeName=`vector`;var x9=class extends a6{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new p6(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},S9=class extends x9{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(a6.DEFAULT_UP),this.updateMatrix(),this.groundColor=new p6(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},C9=new r3,w9=new X,T9=new X,E9=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Y(512,512),this.mapType=y0,this.map=null,this.mapPass=null,this.matrix=new r3,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new i5,this._frameExtents=new Y(1,1),this._viewportCount=1,this._viewports=[new T4(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;w9.setFromMatrixPosition(e.matrixWorld),t.position.copy(w9),T9.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(T9),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){C9.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(C9,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(C9)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},eS=new X,tS=new s4,nS=new X,rS=class extends a6{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new r3,this.projectionMatrix=new r3,this.projectionMatrixInverse=new r3,this.coordinateSystem=p2,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(eS,tS,nS),nS.x===1&&nS.y===1&&nS.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(eS,tS,nS.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(eS,tS,nS),nS.x===1&&nS.y===1&&nS.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(eS,tS,nS.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},iS=new X,aS=new Y,oS=new Y,sS=class extends rS{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=w2*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(C2*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return w2*2*Math.atan(Math.tan(C2*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){iS.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(iS.x,iS.y).multiplyScalar(-e/iS.z),iS.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(iS.x,iS.y).multiplyScalar(-e/iS.z)}getViewSize(e,t){return this.getViewBounds(e,aS,oS),t.subVectors(oS,aS)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(C2*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},cS=class extends E9{constructor(){super(new sS(90,1,.5,500)),this.isPointLightShadow=!0}},lS=class extends x9{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new cS}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},uS=class extends rS{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},dS=class extends E9{constructor(){super(new uS(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},fS=class extends x9{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(a6.DEFAULT_UP),this.updateMatrix(),this.target=new a6,this.shadow=new dS}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},pS=class extends p8{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},mS=-90,hS=1,gS=class extends a6{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new sS(mS,hS,e,t);r.layers=this.layers,this.add(r);let i=new sS(mS,hS,e,t);i.layers=this.layers,this.add(i);let a=new sS(mS,hS,e,t);a.layers=this.layers,this.add(a);let o=new sS(mS,hS,e,t);o.layers=this.layers,this.add(o);let s=new sS(mS,hS,e,t);s.layers=this.layers,this.add(s);let c=new sS(mS,hS,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},_S=class extends sS{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},vS=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=yS.bind(this),e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function yS(){this._document.hidden===!1&&this.reset()}var bS=RegExp(`[\\[\\]\\.:\\/]`,`g`),xS=`[^\\[\\]\\.:\\/]`,SS=`((?:WC+[\\/:])*)`.replace(`WC`,xS),CS=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,xS),wS=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,xS),TS=RegExp(`^`+SS+`([^\\[\\]:\\/]+)?`+CS+wS+`$`),ES=[`material`,`materials`,`bones`,`map`],eC=[`__proto__`,`constructor`,`prototype`],tC=class{constructor(e,t,n){let r=n||nC.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},nC=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(bS,``)}static parseTrackName(e){let t=TS.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);ES.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){q(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(eC.includes(r)||eC.includes(n.objectIndex)||eC.includes(i)||eC.includes(a)){J(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){J(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){J(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){J(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){J(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){J(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){J(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){J(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){J(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){J(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){J(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){J(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};nC.Composite=tC,nC.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},nC.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},nC.prototype.GetterByBindingType=[nC.prototype._getValue_direct,nC.prototype._getValue_array,nC.prototype._getValue_arrayElement,nC.prototype._getValue_toArray],nC.prototype.SetterByBindingTypeAndVersioning=[[nC.prototype._setValue_direct,nC.prototype._setValue_direct_setNeedsUpdate,nC.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[nC.prototype._setValue_array,nC.prototype._setValue_array_setNeedsUpdate,nC.prototype._setValue_array_setMatrixWorldNeedsUpdate],[nC.prototype._setValue_arrayElement,nC.prototype._setValue_arrayElement_setNeedsUpdate,nC.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[nC.prototype._setValue_fromArray,nC.prototype._setValue_fromArray_setNeedsUpdate,nC.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var rC=new r3,iC=class{constructor(e,t,n=0,r=1/0){this.ray=new w8(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new m3,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):J(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return rC.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(rC),this}intersectObject(e,t=!0,n=[]){return oC(e,this,n,t),n.sort(aC),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)oC(e[r],this,n,t);return n.sort(aC),n}};function aC(e,t){return e.distance-t.distance}function oC(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)oC(r[e],t,n,!0)}}function sC(e,t,n,r){let i=function(e){switch(e){case y0:case b0:return{byteLength:1,components:1};case S0:case x0:case E0:return{byteLength:2,components:1};case ev:case tv:return{byteLength:2,components:4};case w0:case C0:case T0:return{byteLength:4,components:1};case rv:case iv:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case av:return e*t;case uv:case dv:return e*t/i.components*i.byteLength;case fv:case pv:return e*t*2/i.components*i.byteLength;case ov:return e*t*3/i.components*i.byteLength;case sv:case mv:return e*t*4/i.components*i.byteLength;case hv:case gv:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case _v:case vv:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case bv:case Sv:return Math.max(e,16)*Math.max(t,8)/4;case yv:case xv:return Math.max(e,8)*Math.max(t,8)/2;case Cv:case wv:case Ev:case ey:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Tv:case ty:case ny:case ry:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case iy:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ay:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case oy:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case sy:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case cy:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ly:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case uy:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case dy:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case fy:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case py:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case my:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case hy:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case gy:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case _y:case vy:case yy:return Math.ceil(e/4)*Math.ceil(t/4)*16;case by:case xy:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Sy:case Cy:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}}),typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?q(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function cC(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function lC(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var uC={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},dC=class extends e3{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new s5(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new f5(5,5,5),i=new C7({name:`CubemapFromEquirect`,uniforms:g7(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new gx(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=g0),new gS(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},fC=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new gS(1,10,null),this._boxMesh=new gx(new f5(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=gC(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=hC(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gC(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hC(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function pC(e,t,n){return new dC(e,{minFilter:v0,generateMipmaps:t,type:E0,colorSpace:s2,depthBuffer:n})}function mC(e,t,n){return new C7({name:e,uniforms:t,vertexShader:uC.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function hC(e){return mC(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function gC(e){return mC(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var _C=256,vC=256,yC=512,bC=class{constructor(e){this._cubeMapGenerator=new fC(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(n4(6/i),16),_C),o=Math.min(2*a,vC),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=pC(a,!1,!1),n.texture.minFilter=g0);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=mC(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(n4(n),vC),yC);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=pC(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},Z={common:{diffuse:{value:new p6(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new u4},alphaMap:{value:null},alphaMapTransform:{value:new u4},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new u4}},envmap:{envMap:{value:null},envMapRotation:{value:new u4},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new u4}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new u4}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new u4},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new u4},normalScale:{value:new Y(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new u4},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new u4}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new u4}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new u4}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new p6(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new p6(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new u4},alphaTest:{value:0},uvTransform:{value:new u4}},sprite:{diffuse:{value:new p6(0xffffff)},opacity:{value:1},center:{value:new Y(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new u4},alphaMap:{value:null},alphaMapTransform:{value:new u4},alphaTest:{value:0}}},xC={basic:{uniforms:_7([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.fog]),vertexShader:uC.meshbasic_vert,fragmentShader:uC.meshbasic_frag},lambert:{uniforms:_7([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new p6(0)},envMapIntensity:{value:1}}]),vertexShader:uC.meshlambert_vert,fragmentShader:uC.meshlambert_frag},phong:{uniforms:_7([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new p6(0)},specular:{value:new p6(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:uC.meshphong_vert,fragmentShader:uC.meshphong_frag},standard:{uniforms:_7([Z.common,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.roughnessmap,Z.metalnessmap,Z.fog,Z.lights,{emissive:{value:new p6(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:uC.meshphysical_vert,fragmentShader:uC.meshphysical_frag},toon:{uniforms:_7([Z.common,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.gradientmap,Z.fog,Z.lights,{emissive:{value:new p6(0)}}]),vertexShader:uC.meshtoon_vert,fragmentShader:uC.meshtoon_frag},matcap:{uniforms:_7([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,{matcap:{value:null}}]),vertexShader:uC.meshmatcap_vert,fragmentShader:uC.meshmatcap_frag},points:{uniforms:_7([Z.points,Z.fog]),vertexShader:uC.points_vert,fragmentShader:uC.points_frag},dashed:{uniforms:_7([Z.common,Z.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:uC.linedashed_vert,fragmentShader:uC.linedashed_frag},depth:{uniforms:_7([Z.common,Z.displacementmap]),vertexShader:uC.depth_vert,fragmentShader:uC.depth_frag},normal:{uniforms:_7([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,{opacity:{value:1}}]),vertexShader:uC.meshnormal_vert,fragmentShader:uC.meshnormal_frag},sprite:{uniforms:_7([Z.sprite,Z.fog]),vertexShader:uC.sprite_vert,fragmentShader:uC.sprite_frag},background:{uniforms:{uvTransform:{value:new u4},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:uC.background_vert,fragmentShader:uC.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new u4}},vertexShader:uC.backgroundCube_vert,fragmentShader:uC.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:uC.cube_vert,fragmentShader:uC.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:uC.equirect_vert,fragmentShader:uC.equirect_frag},distance:{uniforms:_7([Z.common,Z.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:uC.distance_vert,fragmentShader:uC.distance_frag},shadow:{uniforms:_7([Z.lights,Z.fog,{color:{value:new p6(0)},opacity:{value:1}}]),vertexShader:uC.shadow_vert,fragmentShader:uC.shadow_frag}};xC.physical={uniforms:_7([xC.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new u4},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new u4},clearcoatNormalScale:{value:new Y(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new u4},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new u4},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new u4},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new u4},sheen:{value:0},sheenColor:{value:new p6(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new u4},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new u4},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new u4},transmissionSamplerSize:{value:new Y},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new u4},attenuationDistance:{value:0},attenuationColor:{value:new p6(0)},specularColor:{value:new p6(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new u4},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new u4},anisotropyVector:{value:new Y},anisotropyMap:{value:null},anisotropyMapTransform:{value:new u4}}]),vertexShader:uC.meshphysical_vert,fragmentShader:uC.meshphysical_frag};var SC={r:0,b:0,g:0},CC=new r3,wC=new u4;wC.set(-1,0,0,0,1,0,0,0,1);function TC(e,t,n,r,i,a){let o=new p6(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new bC(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(SC,y7(e)),n.buffers.color.setClear(SC.r,SC.g,SC.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new gx(new f5(1,1,1),new C7({name:`BackgroundCubeMaterial`,uniforms:g7(xC.backgroundCube.uniforms),vertexShader:xC.backgroundCube.vertexShader,fragmentShader:xC.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(CC.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(wC),l.material.toneMapped=m4.getTransfer(i.colorSpace)!==l2,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new gx(new f7(2,2),new C7({name:`BackgroundMaterial`,uniforms:g7(xC.background.uniforms),vertexShader:xC.background.vertexShader,fragmentShader:xC.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=m4.getTransfer(i.colorSpace)!==l2,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function EC(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function ew(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function tw(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(q(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&q(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&q(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function nw(e){let t=this,n=null,r=0,i=!1,a=!1,o=new _8,s=new u4,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var rw=256,iw=3,aw=20,ow=256,sw=16,cw=3,lw=new X,uw=new p6,dw=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new fC(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=lw}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(uw));let h=new gS(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(rw,n4(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?rw:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=pC(e,!1,!1),n=Math.log2(e)-iw;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=pC(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=mC(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ow}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`),this._integrationMaterial=mC(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:sw}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/sw);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-cw)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(ow*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=mC(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${aw}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function fw(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new dw(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new dw(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new dC(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function pw(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&v2(`WebGLRenderer: `+e+` extension not supported.`),t}}}function mw(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?Tb:wb)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function hw(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function gw(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:J(`WebGLInfo: Unknown draw mode:`,r)}}}}function _w(e,t,n){let r=new WeakMap,i=new T4;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new t3(h,p,m,u);g.type=T0,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new Y(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function vw(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var yw={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function bw(e,t,n,r,i,a){let o=new e3(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new p8;u.setAttribute(`position`,new Eb([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new Eb([0,2,0,0,2,0],2));let d=new w7({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new gx(u,d),p=new uS(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new e3(t,n,{type:E0,depthBuffer:!1,stencilBuffer:!1}),c=new e3(t,n,{type:E0,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new l5(t,n),a===!0&&(l.format=lv,l.type=nv)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},m4.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=yw[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var xw=new w4,Sw=new l5(1,1),Cw=new u5(1),ww=new t3,Tw=new n3,Ew=new s5,eT=[],tT=[],nT=new Float32Array(16),rT=new Float32Array(9),iT=new Float32Array(4);function aT(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=eT[i];if(a===void 0&&(a=new Float32Array(i),eT[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function oT(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function sT(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function cT(e,t){let n=tT[t];n===void 0&&(n=new Int32Array(t),tT[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function lT(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function uT(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(oT(n,t))return;e.uniform2fv(this.addr,t),sT(n,t)}}function dT(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(oT(n,t))return;e.uniform3fv(this.addr,t),sT(n,t)}}function fT(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(oT(n,t))return;e.uniform4fv(this.addr,t),sT(n,t)}}function pT(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(oT(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),sT(n,t)}else{if(oT(n,r))return;iT.set(r),e.uniformMatrix2fv(this.addr,!1,iT),sT(n,r)}}function mT(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(oT(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),sT(n,t)}else{if(oT(n,r))return;rT.set(r),e.uniformMatrix3fv(this.addr,!1,rT),sT(n,r)}}function hT(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(oT(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),sT(n,t)}else{if(oT(n,r))return;nT.set(r),e.uniformMatrix4fv(this.addr,!1,nT),sT(n,r)}}function gT(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function _T(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(oT(n,t))return;e.uniform2iv(this.addr,t),sT(n,t)}}function vT(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(oT(n,t))return;e.uniform3iv(this.addr,t),sT(n,t)}}function yT(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(oT(n,t))return;e.uniform4iv(this.addr,t),sT(n,t)}}function bT(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function xT(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(oT(n,t))return;e.uniform2uiv(this.addr,t),sT(n,t)}}function ST(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(oT(n,t))return;e.uniform3uiv(this.addr,t),sT(n,t)}}function CT(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(oT(n,t))return;e.uniform4uiv(this.addr,t),sT(n,t)}}function wT(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function TT(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?wT(Sw):xw,n.setTexture2D(t||a,i)}function ET(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Tw,i)}function eE(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?wT(Cw):Ew,n.setTextureCube(t||a,i)}function tE(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||ww,i)}function nE(e,t){e.uniform1fv(this.addr,t)}function rE(e,t){let n=aT(t,this.size,2);e.uniform2fv(this.addr,n)}function iE(e,t){let n=aT(t,this.size,3);e.uniform3fv(this.addr,n)}function aE(e,t){let n=aT(t,this.size,4);e.uniform4fv(this.addr,n)}function oE(e,t){let n=aT(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function sE(e,t){let n=aT(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function cE(e,t){let n=aT(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function lE(e,t){e.uniform1iv(this.addr,t)}function uE(e,t){e.uniform2iv(this.addr,t)}function dE(e,t){e.uniform3iv(this.addr,t)}function fE(e,t){e.uniform4iv(this.addr,t)}function pE(e,t){e.uniform1uiv(this.addr,t)}function mE(e,t){e.uniform2uiv(this.addr,t)}function hE(e,t){e.uniform3uiv(this.addr,t)}function gE(e,t){e.uniform4uiv(this.addr,t)}function _E(e,t,n){let r=this.cache,i=t.length,a=cT(n,i),o;oT(r,a)||(e.uniform1iv(this.addr,a),sT(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?wT(Sw):xw;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function vE(e,t,n){let r=this.cache,i=t.length,a=cT(n,i);oT(r,a)||(e.uniform1iv(this.addr,a),sT(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Tw,a[e])}function yE(e,t,n){let r=this.cache,i=t.length,a=cT(n,i),o;oT(r,a)||(e.uniform1iv(this.addr,a),sT(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?wT(Cw):Ew;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function bE(e,t,n){let r=this.cache,i=t.length,a=cT(n,i);oT(r,a)||(e.uniform1iv(this.addr,a),sT(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||ww,a[e])}var xE=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return lT;case 35664:return uT;case 35665:return dT;case 35666:return fT;case 35674:return pT;case 35675:return mT;case 35676:return hT;case 5124:case 35670:return gT;case 35667:case 35671:return _T;case 35668:case 35672:return vT;case 35669:case 35673:return yT;case 5125:return bT;case 36294:return xT;case 36295:return ST;case 36296:return CT;case 35678:case 36198:case 36298:case 36306:case 35682:return TT;case 35679:case 36299:case 36307:return ET;case 35680:case 36300:case 36308:case 36293:return eE;case 36289:case 36303:case 36311:case 36292:return tE}}(t.type)}},SE=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return nE;case 35664:return rE;case 35665:return iE;case 35666:return aE;case 35674:return oE;case 35675:return sE;case 35676:return cE;case 5124:case 35670:return lE;case 35667:case 35671:return uE;case 35668:case 35672:return dE;case 35669:case 35673:return fE;case 5125:return pE;case 36294:return mE;case 36295:return hE;case 36296:return gE;case 35678:case 36198:case 36298:case 36306:case 35682:return _E;case 35679:case 36299:case 36307:return vE;case 35680:case 36300:case 36308:case 36293:return yE;case 36289:case 36303:case 36311:case 36292:return bE}}(t.type)}},CE=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},wE=/(\w+)(\])?(\[|\.)?/g;function TE(e,t){e.seq.push(t),e.map[t.id]=t}function EE(e,t,n){let r=e.name,i=r.length;for(wE.lastIndex=0;;){let a=wE.exec(r),o=wE.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){TE(n,l===void 0?new xE(s,e,t):new SE(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new CE(s),TE(n,e)),n=e}}}var eD=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);EE(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function tD(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var nD=37297,rD=0,iD=new u4;function aD(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var oD={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},sD=new X;function cD(e){return e!==``}function lD(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function uD(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var dD=/^[ \t]*#include +<([\w\d./]+)>/gm;function fD(e){return e.replace(dD,pD)}function pD(e,t){let n=uC[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return fD(n)}var mD=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hD(e){return e.replace(mD,gD)}function gD(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function _D(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var vD={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},yD={302:`ENVMAP_MODE_REFRACTION`},bD={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function xD(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return vD[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:yD[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:bD[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(cD).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(cD).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(cD).join(`
`)).length>0&&(g+=`
`)):(h=[_D(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(cD).join(`
`),g=[_D(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:uC.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=oD[t];return n===void 0?(q(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,uC.colorspace_pars_fragment,function(e,t){let n=function(e){m4._getMatrix(iD,m4.workingColorSpace,e);let t=`mat3( ${iD.elements.map(e=>e.toFixed(4))} )`;switch(m4.getTransfer(e)){case c2:return[t,`LinearTransferOETF`];case l2:return[t,`sRGBTransferOETF`];default:return q(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(m4.getLuminanceCoefficients(sD),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${sD.x.toFixed(4)}, ${sD.y.toFixed(4)}, ${sD.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(cD).join(`
`)),o=fD(o),o=lD(o,n),o=uD(o,n),s=fD(s),s=lD(s,n),s=uD(s,n),o=hD(o),s=hD(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=tD(i,i.VERTEX_SHADER,v),x=tD(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=aD(i,b,`vertex`),n=aD(i,x,`fragment`);J(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):q(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new eD(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,nD)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=rD++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var SD=0,CD=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new wD(e),t.set(e,n)),n}},wD=class{constructor(e){this.id=SD++,this.code=e,this.usedTimes=0}};function TD(e,t,n,r,i,a){let o=new m3,s=new CD,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&q(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=xC[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,ee=m.isBatchedMesh===!0,te=!!i.map,ne=!!i.matcap,re=!!x,ie=re&&x.isPMREMTexture===!0,ae=!!i.aoMap,oe=!!i.lightMap,se=!!i.bumpMap&&i.wireframe===!1,P=!!i.normalMap,F=!!i.displacementMap,ce=!!i.emissiveMap,le=!!i.metalnessMap,ue=!!i.roughnessMap,de=i.anisotropy>0,I=i.clearcoat>0,fe=i.diffuseRoughness>0,pe=i.dispersion>0,me=i.retroreflectivity>0,he=i.iridescence>0,ge=i.sheen>0,_e=i.transmission>0,ve=de&&!!i.anisotropyMap,ye=I&&!!i.clearcoatMap,L=I&&!!i.clearcoatNormalMap,be=I&&!!i.clearcoatRoughnessMap,R=fe&&!!i.diffuseRoughnessMap,z=he&&!!i.iridescenceMap,B=he&&!!i.iridescenceThicknessMap,V=ge&&!!i.sheenColorMap,H=ge&&!!i.sheenRoughnessMap,xe=!!i.specularMap,U=!!i.specularColorMap,W=!!i.specularIntensityMap,Se=_e&&!!i.transmissionMap,Ce=_e&&!!i.thicknessMap,we=!!i.gradientMap,Te=!!i.alphaMap,Ee=i.alphaTest>0,et=!!i.alphaHash,tt=!!i.extensions,nt=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(nt=e.toneMapping);let rt=ie?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,it={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:ee,batchingColor:ee&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:m4.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:te,matcap:ne,envMap:re,envMapMode:re&&x.mapping,envMapPMREM:ie,envMapMaxLod:ie?rt.length-1:null,envMapSize:ie?rt[0].width:null,aoMap:ae,lightMap:oe,bumpMap:se,normalMap:P,displacementMap:F,emissiveMap:ce,normalMapObjectSpace:P&&i.normalMapType===1,normalMapTangentSpace:P&&i.normalMapType===0,packedNormalMap:P&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:le,roughnessMap:ue,anisotropy:de,anisotropyMap:ve,clearcoat:I,clearcoatMap:ye,clearcoatNormalMap:L,clearcoatRoughnessMap:be,diffuseRoughness:fe,diffuseRoughnessMap:R,dispersion:pe,retroreflection:me,iridescence:he,iridescenceMap:z,iridescenceThicknessMap:B,sheen:ge,sheenColorMap:V,sheenRoughnessMap:H,specularMap:xe,specularColorMap:U,specularIntensityMap:W,transmission:_e,transmissionMap:Se,thicknessMap:Ce,gradientMap:we,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Te,alphaTest:Ee,alphaHash:et,combine:i.combine,mapUv:te&&p(i.map.channel),aoMapUv:ae&&p(i.aoMap.channel),lightMapUv:oe&&p(i.lightMap.channel),bumpMapUv:se&&p(i.bumpMap.channel),normalMapUv:P&&p(i.normalMap.channel),displacementMapUv:F&&p(i.displacementMap.channel),emissiveMapUv:ce&&p(i.emissiveMap.channel),metalnessMapUv:le&&p(i.metalnessMap.channel),roughnessMapUv:ue&&p(i.roughnessMap.channel),anisotropyMapUv:ve&&p(i.anisotropyMap.channel),clearcoatMapUv:ye&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:L&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:be&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:R&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:z&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:B&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:V&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:H&&p(i.sheenRoughnessMap.channel),specularMapUv:xe&&p(i.specularMap.channel),specularColorMapUv:U&&p(i.specularColorMap.channel),specularIntensityMapUv:W&&p(i.specularIntensityMap.channel),transmissionMapUv:Se&&p(i.transmissionMap.channel),thicknessMapUv:Ce&&p(i.thicknessMap.channel),alphaMapUv:Te&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(P||de),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(te||Te),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&P===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:nt,decodeVideoTexture:te&&i.map.isVideoTexture===!0&&m4.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ce&&i.emissiveMap.isVideoTexture===!0&&m4.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:tt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(tt&&i.extensions.multiDraw===!0||ee)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return it.vertexUv1s=c.has(1),it.vertexUv2s=c.has(2),it.vertexUv3s=c.has(3),c.clear(),it},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=xC[t];n=b7.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new xD(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function ED(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function eO(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function tO(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function nO(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||eO),r.length>1&&r.sort(t||tO),i.length>1&&i.sort(t||tO)}}}function rO(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new nO,e.set(t,[i])):n>=r.length?(i=new nO,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function iO(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new X,color:new p6};break;case`SpotLight`:n={position:new X,direction:new X,color:new p6,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new X,color:new p6,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new X,skyColor:new p6,groundColor:new p6};break;case`RectAreaLight`:n={color:new p6,position:new X,halfWidth:new X,halfHeight:new X}}return e[t.id]=n,n}}}var aO=0;function oO(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function sO(e){let t=new iO,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Y};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Y,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new X,a=new r3,o=new r3;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(oO);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Z.LTC_FLOAT_1,r.rectAreaLTC2=Z.LTC_FLOAT_2):(r.rectAreaLTC1=Z.LTC_HALF_1,r.rectAreaLTC2=Z.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=aO++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function cO(e){let t=new sO(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function lO(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new cO(e),t.set(n,[a])):r>=i.length?(a=new cO(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var uO=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,dO=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,fO=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],pO=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],mO=new r3,hO=new X,gO=new X;function _O(e,t,n){let r=new i5,i=new Y,a=new Y,o=new T4,s=new E7,c=new e9,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new C7({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Y},radius:{value:4}},vertexShader:uO,fragmentShader:dO}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new p8;m.setAttribute(`position`,new Cb(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new gx(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(q(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){q(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){q(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new e3(i.x,i.y,{format:fv,type:E0,minFilter:g0,magFilter:g0,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new l5(i.x,i.y,T0),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=cv,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=p0,d.map.depthTexture.magFilter=p0}else l.isPointLight?(d.map=new dC(i.x),d.map.depthTexture=new u5(i.x,w0)):(d.map=new e3(i.x,i.y),d.map.depthTexture=new l5(i.x,i.y,w0)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=cv,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=g0,d.map.depthTexture.magFilter=g0):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=p0,d.map.depthTexture.magFilter=p0);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),hO.setFromMatrixPosition(l.matrixWorld),e.position.copy(hO),gO.copy(e.position),gO.add(fO[t]),e.up.copy(pO[t]),e.lookAt(gO),e.updateMatrixWorld(),n.makeTranslation(-hO.x,-hO.y,-hO.z),mO.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(mO,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new e3(i.x,i.y,{format:fv,type:E0}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function vO(e,t){let n=new function(){let t=!1,n=new T4,r=null,i=new T4(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?se(e.DEPTH_TEST):P(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=y2[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?se(e.STENCIL_TEST):P(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new p6(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,ee={},te=e.getParameter(e.SCISSOR_BOX),ne=e.getParameter(e.VIEWPORT),re=new T4().fromArray(te),ie=new T4().fromArray(ne);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let oe={};oe[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),se(e.DEPTH_TEST),r.setFunc(3),ue(!1),de(1),se(e.CULL_FACE),le(0);function se(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function P(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let F={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};F[103]=e.MIN,F[104]=e.MAX;let ce={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function le(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(P(e.BLEND),p=!1);else if(p===!1&&(se(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:J(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:J(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:J(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:J(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(F[n],F[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ce[r],ce[i],ce[o],ce[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function ue(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function de(t){t===0?P(e.CULL_FACE):(se(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function I(t,n,i){t?(se(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):P(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:se,disable:P,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:le,setMaterial:function(t,a){t.side===2?P(e.CULL_FACE):se(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ue(o),t.blending===1&&t.transparent===!1?le(0):le(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),I(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?se(e.SAMPLE_ALPHA_TO_COVERAGE):P(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ue,setCullFace:de,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:I,setScissorTest:function(t){t?se(e.SCISSOR_TEST):P(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=ee[r];i===void 0&&(i={type:void 0,texture:void 0},ee[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=ee[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){J(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){J(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){J(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){J(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){J(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){J(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){J(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){J(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){J(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){J(`WebGLState:`,e)}},scissor:function(t){re.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),re.copy(t))},viewport:function(t){ie.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ie.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,ee={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new p6(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,re.set(0,0,e.canvas.width,e.canvas.height),ie.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function yO(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Y,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):m2(`canvas`)}function v(e,t,n){let r=1,i=pe(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),q(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&q(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];q(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||q(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?c2:m4.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,q(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&j(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(t){t.removeEventListener(`dispose`,O),E(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function j(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}let M=0;function N(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)q(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)q(`WebGLRenderer: Texture marked for update but image is incomplete`);else{se(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ee(t,o){let s=r.get(t);t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=ae(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=m4.getPrimaries(m4.workingColorSpace),r=o.colorSpace===``?null:m4.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=fe(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(ie(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===lv,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?q(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=pe(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)}let te={[u0]:e.REPEAT,[d0]:e.CLAMP_TO_EDGE,[f0]:e.MIRRORED_REPEAT},ne={[p0]:e.NEAREST,[m0]:e.NEAREST_MIPMAP_NEAREST,[h0]:e.NEAREST_MIPMAP_LINEAR,[g0]:e.LINEAR,[_0]:e.LINEAR_MIPMAP_NEAREST,[v0]:e.LINEAR_MIPMAP_LINEAR},re={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ie(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&v2(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=p0,s=s!==1003&&s!==1006&&a.mipmaps.length>0?m0:p0),e.texParameteri(n,e.TEXTURE_WRAP_S,te[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,te[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,te[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ne[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ne[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,re[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ae(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&j(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function oe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function se(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ae(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=m4.getPrimaries(m4.workingColorSpace),r=o.colorSpace===``?null:m4.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=fe(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);ie(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,T=f.__version===void 0||l===!0,E=u.dataReady,D=w(o,r);if(o.isDepthTexture)h=C(o.format===lv,o.type),T&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(T&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),E&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=oe(n.start,r.width,4),c=oe(t.start,r.width,4);n.start<=i+1&&a===c&&oe(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(E){if(o.layerUpdates.size>0){let r=sC(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else q(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?q(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),E){if(o.layerUpdates.size>0){let t=sC(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(T&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(T){if(x)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(T||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&T){let t=pe(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(T){let t=pe(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function P(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),I(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,de(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function F(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;I(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,de(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,de(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);I(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,de(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,de(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ce(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?ee(i.depthTexture,0):N(i.depthTexture,0);let u=c.__webglTexture,d=de(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)I(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)I(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function le(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ce(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ce(i.__webglFramebuffer[0],t,0):ce(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),F(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),F(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ue=[];function de(e){return Math.min(i.maxSamples,e.samples)}function I(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function fe(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(m4.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&q(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):J(`WebGLTextures: Unsupported texture color space:`,n)),t}function pe(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=M;return e>=i.maxTextures&&q(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),M+=1,e},this.resetTextureUnits=function(){M=0},this.getTextureUnits=function(){return M},this.setTextureUnits=function(e){M=e},this.setTexture2D=N,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?se(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?se(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ee,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&P(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&le(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&I(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=de(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),F(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ie(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)P(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else P(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ie(c,a),P(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ie(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)P(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else P(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&le(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(I(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(ue.length=0,ue.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ue.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ue))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=le,this.setupFrameBufferTexture=P,this.useMultisampledRTT=I,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function bO(e,t){return{convert:function(n,r=``){let i,a=m4.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var xO=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,SO=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,CO=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new d5(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new C7({vertexShader:xO,fragmentShader:SO,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new gx(new f7(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wO=class extends b2{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new CO,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new Y,C=null,w=null,T=new sS;T.viewport=new T4;let E=new sS;E.viewport=new T4;let D=[T,E],O=new _S,k=null,A=null;function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,N);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,ne.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}function N(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function ee(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new c6,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new c6,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new c6,b[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&q(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&q(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,N),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?lv:cv,a=_.stencil?nv:w0);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new e3(d.textureWidth,d.textureHeight,{format:sv,type:y0,depthTexture:new l5(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new e3(f.framebufferWidth,f.framebufferHeight,{format:sv,type:y0,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ne.setContext(r),ne.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;ee(O,i);for(let e=0;e<a.length;e++)ee(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=w2*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,O,i)},this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let te=null,ne=new cC;ne.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new sS,o.layers.enable(n),o.viewport=new T4,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new d5,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}te&&te(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){te=e},this.dispose=function(){}}},TO=new r3,EO=new u4;EO.set(-1,0,0,0,1,0,0,0,1);function ek(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(TO.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(EO),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,y7(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function tk(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?q(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):q(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var nk=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),rk=null,ik=class{constructor(e={}){let{canvas:t=function(){let e=m2(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=y0}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([mv,pv,dv]),g=new Set([y0,w0,S0,nv,ev,tv]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=o2;let j=0,M=0,N=null,ee=-1,te=null,ne=new T4,re=new T4,ie=null,ae=new p6(0),oe=0,se=t.width,P=t.height,F=1,ce=null,le=null,ue=new T4(0,0,se,P),de=new T4(0,0,se,P),I=!1,fe=new i5,pe=new o5,me=!1,he=!1,ge=new r3,_e=new X,ve=new T4,ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},L=!1;function be(){return N===null?F:1}let R=n;function z(e,n){return t.getContext(e,n)}let B,V,H,xe,U,W,Se,Ce,we,Te,Ee,et,tt,nt,rt,it,at,ot,st,ct,lt,ut,dt;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,mt,!1),t.addEventListener(`webglcontextrestored`,ht,!1),t.addEventListener(`webglcontextcreationerror`,gt,!1),R===null){let t=`webgl2`;if((R=z(t,e))===null)throw z(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}ft()}catch(e){throw t.removeEventListener(`webglcontextlost`,mt,!1),t.removeEventListener(`webglcontextrestored`,ht,!1),t.removeEventListener(`webglcontextcreationerror`,gt,!1),J(`WebGLRenderer: `+e.message),e}function ft(){B=new pw(R),B.init(),lt=new bO(R,B),V=new tw(R,B,e,lt),H=new vO(R,B),V.reversedDepthBuffer&&d&&H.buffers.depth.setReversed(!0),O=R.createFramebuffer(),k=R.createFramebuffer(),A=R.createFramebuffer(),xe=new gw(R),U=new ED,W=new yO(R,B,H,U,V,lt,xe),Se=new fw(T),Ce=new lC(R),ut=new EC(R,Ce),we=new mw(R,Ce,xe,ut),Te=new vw(R,we,Ce,ut,xe),ot=new _w(R,V,W),rt=new nw(U),Ee=new TD(T,Se,B,V,ut,rt),et=new ek(T,U),tt=new rO,nt=new lO(B),at=new TC(T,Se,H,Te,p,s),it=new _O(T,Te,V),dt=new tk(R,xe,V,H),st=new ew(R,B,xe),ct=new hw(R,B,xe),xe.programs=Ee.programs,T.capabilities=V,T.extensions=B,T.properties=U,T.renderLists=tt,T.shadowMap=it,T.state=H,T.info=xe}m!==1009&&(w=new bw(m,t.width,t.height,o,r,i));let pt=new wO(T,R);function mt(e){e.preventDefault(),g2(`WebGLRenderer: Context Lost.`),E=!0}function ht(){g2(`WebGLRenderer: Context Restored.`),E=!1;let e=xe.autoReset,t=it.enabled,n=it.autoUpdate,r=it.needsUpdate,i=it.type;ft(),xe.autoReset=e,it.enabled=t,it.autoUpdate=n,it.needsUpdate=r,it.type=i}function gt(e){J(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function _t(e){let t=e.target;t.removeEventListener(`dispose`,_t),function(e){(function(e){let t=U.get(e).programs;t!==void 0&&(t.forEach(function(e){Ee.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&Ee.releaseShaderCache(e)})(e),U.remove(e)}(t)}function vt(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),me===!0&&rt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,nn(e,t,r),e.side=0,e.needsUpdate=!0,nn(e,t,r),e.side=2):nn(e,t,r)}this.xr=pt,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let e=B.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=B.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(e){e!==void 0&&e!==F&&(F=e,this.setSize(se,P,!1))},this.getSize=function(e){return e.set(se,P)},this.setSize=function(e,n,r=!0){pt.isPresenting?q(`WebGLRenderer: Can't change size while VR device is presenting.`):(se=e,P=n,t.width=Math.floor(e*F),t.height=Math.floor(n*F),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(se*F,P*F).floor()},this.setDrawingBufferSize=function(e,n,r){se=e,P=n,F=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)J(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){q(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ne)},this.getViewport=function(e){return e.copy(ue)},this.setViewport=function(e,t,n,r){e.isVector4?ue.set(e.x,e.y,e.z,e.w):ue.set(e,t,n,r),H.viewport(ne.copy(ue).multiplyScalar(be()).round())},this.getScissor=function(e){return e.copy(de)},this.setScissor=function(e,t,n,r){e.isVector4?de.set(e.x,e.y,e.z,e.w):de.set(e,t,n,r),H.scissor(re.copy(de).multiplyScalar(be()).round())},this.getScissorTest=function(){return I},this.setScissorTest=function(e){H.setScissorTest(I=e)},this.setOpaqueSort=function(e){ce=e},this.setTransparentSort=function(e){le=e},this.getClearColor=function(e){return e.copy(at.getClearColor())},this.setClearColor=function(){at.setClearColor(...arguments)},this.getClearAlpha=function(){return at.getClearAlpha()},this.setClearAlpha=function(){at.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=h.has(t)}if(e){let e=N.texture.type,t=g.has(e),n=at.getClearColor(),r=at.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,R.clearBufferuiv(R.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,R.clearBufferiv(R.COLOR,0,v))}else r|=R.COLOR_BUFFER_BIT}t&&(r|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&R.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,mt,!1),t.removeEventListener(`webglcontextrestored`,ht,!1),t.removeEventListener(`webglcontextcreationerror`,gt,!1),w!==null&&w.dispose(),at.dispose(),tt.dispose(),nt.dispose(),W.dispose(),U.dispose(),Se.dispose(),Te.dispose(),we.dispose(),ut.dispose(),dt.dispose(),Ee.dispose(),pt.dispose(),pt.removeEventListener(`sessionstart`,bt),pt.removeEventListener(`sessionend`,xt),St.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ye);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=ye),W.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?T.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:m4.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Se.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=U.get(r),b=x.state.lights;if(me===!0&&(he===!0||e!==te)){let t=e===te&&r.id===ee;rt.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==rt.numPlanes||v.numIntersection!==rt.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===tn(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=U.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=nn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,h):nn(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(H.useProgram(w.program)&&(k=O=E=!0),r.id!==ee&&(ee=r.id,O=!0),E||te!==e){H.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(R,`projectionMatrix`,e.projectionMatrix),A.setValue(R,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(R,_e.setFromMatrixPosition(e.matrixWorld)),V.logarithmicDepthBuffer&&A.setValue(R,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(R,`isOrthographic`,e.isOrthographicCamera===!0),te!==e&&(te=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(R,`sunShadowMap`,b.state.sunShadowMap,W),b.state.directionalShadowMap.length>0&&A.setValue(R,`directionalShadowMap`,b.state.directionalShadowMap,W),b.state.spotShadowMap.length>0&&A.setValue(R,`spotShadowMap`,b.state.spotShadowMap,W),b.state.pointShadowMap.length>0&&A.setValue(R,`pointShadowMap`,b.state.pointShadowMap,W)),i.isSkinnedMesh){A.setOptional(R,i,`bindMatrix`),A.setOptional(R,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(R,`boneTexture`,e.boneTexture,W))}i.isBatchedMesh&&(A.setOptional(R,i,`batchingTexture`),A.setValue(R,`batchingTexture`,i._matricesTexture,W),A.setOptional(R,i,`batchingIdTexture`),A.setValue(R,`batchingIdTexture`,i._indirectTexture,W),A.setOptional(R,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(R,`batchingColorTexture`,i._colorsTexture,W));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&ot.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(R,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=(rk===null&&(rk=new vx(nk,16,16,fv,E0),rk.name=`DFG_LUT`,rk.minFilter=g0,rk.magFilter=g0,rk.wrapS=d0,rk.wrapT=d0,rk.generateMipmaps=!1,rk.needsUpdate=!0),rk)),O){if(A.setValue(R,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(j,k),a&&r.fog===!0&&et.refreshFogUniforms(j,a),et.refreshMaterialUniforms(j,r,F,P,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}eD.upload(R,rn(v),j,W)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(eD.upload(R,rn(v),j,W),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(R,`center`,i.center),A.setValue(R,`modelViewMatrix`,i.modelViewMatrix),A.setValue(R,`normalMatrix`,i.normalMatrix),A.setValue(R,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];dt.update(n,w),dt.bind(n,w)}}return w}(e,t,n,r,i);H.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=we.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;ut.setup(i,r,s,n,c);let h,g=st;if(c!==null&&(h=Ce.get(c),(g=ct).setIndex(h)),i.isMesh)r.wireframe===!0?(H.setLineWidth(r.wireframeLinewidth*be()),g.setMode(R.LINES)):g.setMode(R.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),H.setLineWidth(e*be()),i.isLineSegments?g.setMode(R.LINES):i.isLineLoop?g.setMode(R.LINE_LOOP):g.setMode(R.LINE_STRIP)}else i.isPoints?g.setMode(R.POINTS):i.isSprite&&g.setMode(R.TRIANGLES);if(i.isBatchedMesh){if(B.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Ce.get(c).bytesPerElement:1,o=U.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(R,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)},this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=nt.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),he=this.localClippingEnabled,(me=rt.init(this.clippingPlanes,he))===!0&&rt.setGlobalState(this.clippingPlanes,t),D!==null&&it.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];vt(o,n,t,e),r.add(o)}else vt(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=U.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}B.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let yt=null;function bt(){St.stop()}function xt(){St.start()}let St=new cC;function Ct(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?pe:fe;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ve.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ge);let i=Te.update(e),a=e.material;a.visible&&b.push(e,i,a,n,ve.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?pe:fe;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Te.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ve.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ve.copy(e.boundingSphere.center)),ve.applyMatrix4(e.matrixWorld).applyMatrix4(ge)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,ve.z,s,t)}}else a.visible&&b.push(e,i,a,n,ve.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)Ct(i[e],t,n,r)}function wt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),me===!0&&rt.setGlobalState(T.clippingPlanes,n),r&&H.viewport(ne.copy(r)),i.length>0&&Et(i,t,n),a.length>0&&Et(a,t,n),o.length>0&&Et(o,t,n),H.buffers.depth.setTest(!0),H.buffers.depth.setMask(!0),H.buffers.color.setMask(!0),H.setPolygonOffset(!1)}function Tt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=B.has(`EXT_color_buffer_half_float`)||B.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new e3(1,1,{generateMipmaps:!0,type:e?E0:y0,minFilter:v0,samples:Math.max(4,V.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:m4.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||ne;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(ae),(oe=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),L&&at.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),me===!0&&rt.setGlobalState(T.clippingPlanes,r),Et(e,n,r),W.updateMultisampleRenderTarget(a),W.updateRenderTargetMipmap(a),B.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,en(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(W.updateMultisampleRenderTarget(a),W.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(ae,oe),d!==void 0&&(r.viewport=d),T.toneMapping=u}function Et(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&en(o,t,n,s,l,c)}}function en(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function tn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function nn(e,t,n){t.isScene!==!0&&(t=ye);let r=U.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=Ee.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=Ee.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Se.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,_t),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return an(e,s),d}else s.uniforms=Ee.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=Ee.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=rt.uniform),an(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=tn(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function rn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=eD.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function an(e,t){let n=U.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function on(e){let t=U.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=V.textureFormatReadable(e.format),t.__typeReadable=V.textureTypeReadable(e.type)),t}St.setAnimationLoop(function(e){yt&&yt(e)}),typeof self<`u`&&St.setContext(self),this.setAnimationLoop=function(e){yt=e,pt.setAnimationLoop(e),e===null?St.stop():St.start()},pt.addEventListener(`sessionstart`,bt),pt.addEventListener(`sessionend`,xt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){J(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=pt.enabled===!0&&pt.isPresenting===!0,r=w!==null&&(N===null||n)&&w.begin(T,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),pt.enabled===!0&&pt.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(pt.cameraAutoUpdate===!0&&pt.updateCamera(t),t=pt.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,N),x=nt.get(e,C.length),x.init(t),x.state.textureUnits=W.getTextureUnits(),C.push(x),ge.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?pe.setFromArrayCamera(t):fe.setFromProjectionMatrix(ge,p2,t.reversedDepth),he=this.localClippingEnabled,me=rt.init(this.clippingPlanes,he),b=tt.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,pt.enabled===!0&&pt.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&Ct(e,t,-1/0,T.sortObjects)}Ct(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(ce,le),(L=pt.enabled===!1||pt.isPresenting===!1||pt.hasDepthSensing()===!1)&&at.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),me===!0&&rt.beginShadows();let i=x.state.shadowsArray;if(it.render(i,e,t),me===!0&&rt.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)Tt(n,r,e,i[t]);L&&at.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];wt(b,e,n,n.viewport)}}else r.length>0&&Tt(n,r,e,t),L&&at.render(e),wt(b,e,t)}N!==null&&M===0&&(W.updateMultisampleRenderTarget(N),W.updateRenderTargetMipmap(N)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),ut.resetDefaultState(),ee=-1,te=null,C.pop(),C.length>0?(x=C[C.length-1],W.setTextureUnits(x.state.textureUnits),me===!0&&rt.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()},this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=U.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),U.get(e.texture).__webglTexture=t,U.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=U.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,j=t,M=n;let r=null,i=!1,a=!1;if(e){let o=U.get(e);if(o.__useDefaultFramebuffer!==void 0){H.bindFramebuffer(R.FRAMEBUFFER,o.__webglFramebuffer),ne.copy(e.viewport),re.copy(e.scissor),ie=e.scissorTest,H.viewport(ne),H.scissor(re),H.setScissorTest(ie),ee=-1;return}if(o.__webglFramebuffer===void 0)W.setupRenderTarget(e);else if(o.__hasExternalTextures)W.rebindTextures(e,U.get(e.texture).__webglTexture,U.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&U.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);W.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=U.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&W.useMultisampledRTT(e)===!1?U.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ne.copy(e.viewport),re.copy(e.scissor),ie=e.scissorTest}else ne.copy(ue).multiplyScalar(F).round(),re.copy(de).multiplyScalar(F).round(),ie=I;if(n!==0&&(r=O),H.bindFramebuffer(R.FRAMEBUFFER,r)&&H.drawBuffers(e,r),H.viewport(ne),H.scissor(re),H.setScissorTest(ie),i){let r=U.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=U.get(e.textures[r]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=U.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,t.__webglTexture,n)}ee=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){J(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=U.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=H.getBoundFramebuffer(R.READ_FRAMEBUFFER);H.bindFramebuffer(R.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let u=on(o);if(u.__formatReadable===!1){J(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){J(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&R.readPixels(t,n,r,i,lt.convert(c),lt.convert(l),a)}finally{H.bindFramebuffer(R.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=U.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=H.getBoundFramebuffer(R.READ_FRAMEBUFFER);H.bindFramebuffer(R.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let f=on(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,p),R.bufferData(R.PIXEL_PACK_BUFFER,a.byteLength,R.STREAM_READ),R.readPixels(t,n,r,i,lt.convert(u),lt.convert(d),0),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),H.bindFramebuffer(R.READ_FRAMEBUFFER,o);let m=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(R,m,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,p),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,a),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),R.deleteBuffer(p),R.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;W.setTexture2D(e,0),H.activeTexture(R.TEXTURE0),R.copyTexSubImage2D(R.TEXTURE_2D,n,0,0,o,s,i,a),H.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=lt.convert(t.format),_=lt.convert(t.type),v;t.isData3DTexture?(W.setTexture3D(t,0),v=R.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(W.setTexture2DArray(t,0),v=R.TEXTURE_2D_ARRAY):(W.setTexture2D(t,0),v=R.TEXTURE_2D),H.activeTexture(R.TEXTURE0),H.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,t.flipY),H.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),H.pixelStorei(R.UNPACK_ALIGNMENT,t.unpackAlignment);let y=H.getParameter(R.UNPACK_ROW_LENGTH),b=H.getParameter(R.UNPACK_IMAGE_HEIGHT),x=H.getParameter(R.UNPACK_SKIP_PIXELS),S=H.getParameter(R.UNPACK_SKIP_ROWS),C=H.getParameter(R.UNPACK_SKIP_IMAGES);H.pixelStorei(R.UNPACK_ROW_LENGTH,h.width),H.pixelStorei(R.UNPACK_IMAGE_HEIGHT,h.height),H.pixelStorei(R.UNPACK_SKIP_PIXELS,l),H.pixelStorei(R.UNPACK_SKIP_ROWS,u),H.pixelStorei(R.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=U.get(e),r=U.get(t),h=U.get(n.__renderTarget),g=U.get(r.__renderTarget);H.bindFramebuffer(R.READ_FRAMEBUFFER,h.__webglFramebuffer),H.bindFramebuffer(R.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,U.get(e).__webglTexture,i,d+n),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,U.get(t).__webglTexture,a,m+n)),R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.DEPTH_BUFFER_BIT,R.NEAREST);H.bindFramebuffer(R.READ_FRAMEBUFFER,null),H.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||U.has(e)){let n=U.get(e),r=U.get(t);H.bindFramebuffer(R.READ_FRAMEBUFFER,k),H.bindFramebuffer(R.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,n.__webglTexture,i),T?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,r.__webglTexture,a),i===0?T?R.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):R.copyTexSubImage2D(v,a,f,p,l,u,o,s):R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.COLOR_BUFFER_BIT,R.NEAREST);H.bindFramebuffer(R.READ_FRAMEBUFFER,null),H.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?R.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h);H.pixelStorei(R.UNPACK_ROW_LENGTH,y),H.pixelStorei(R.UNPACK_IMAGE_HEIGHT,b),H.pixelStorei(R.UNPACK_SKIP_PIXELS,x),H.pixelStorei(R.UNPACK_SKIP_ROWS,S),H.pixelStorei(R.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&R.generateMipmap(v),H.unbindTexture()},this.initRenderTarget=function(e){U.get(e).__webglFramebuffer===void 0&&W.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?W.setTextureCube(e,0):e.isData3DTexture?W.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?W.setTexture2DArray(e,0):W.setTexture2D(e,0),H.unbindTexture()},this.resetState=function(){j=0,M=0,N=null,H.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return p2}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=m4._getDrawingBufferColorSpace(e),t.unpackColorSpace=m4._getUnpackColorSpace()}},ak={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},ok=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},sk=new uS(-1,1,1,-1,0,1),ck=new class extends p8{constructor(){super(),this.setAttribute(`position`,new Eb([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new Eb([0,2,0,0,2,0],2))}},lk=class{constructor(e){this._mesh=new gx(ck,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,sk)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},uk=class extends ok{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof C7?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=b7.clone(e.uniforms),this.material=new C7({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new lk(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?e.setRenderTarget(null):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)),this._fsQuad.render(e)}dispose(){this.material.dispose(),this._fsQuad.dispose()}},dk=class extends ok{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state,a,o;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0),this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},fk=class extends ok{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},pk=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new Y);this._width=n.width,this._height=n.height,t=new e3(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:E0}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new uk(ak),this.copyPass.material.blending=0,this.timer=new vS}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}dk!==void 0&&(r instanceof dk?n=!0:r instanceof fk&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Y);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,(e=this.renderTarget1.clone()).setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},mk=class extends ok{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new p6}render(e,t,n){let r=e.autoClear,i,a;e.autoClear=!1,this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},hk={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new p6(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},gk=class e extends ok{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new Y(256,256):new Y(e.x,e.y),this.clearColor=new p6(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new e3(i,a,{type:E0,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new e3(i,a,{type:E0,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new e3(i,a,{type:E0,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=hk;this.highPassUniforms=b7.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new C7({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new Y(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new X(1,1,1),new X(1,1,1),new X(1,1,1),new X(1,1,1),new X(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=b7.clone(ak.uniforms),this.blendMaterial=new C7({uniforms:this.copyUniforms,vertexShader:ak.vertexShader,fragmentShader:ak.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new p6,this._oldClearAlpha=1,this._basic=new T8,this._fsQuad=new lk(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new Y(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?t.setRenderTarget(null):t.setRenderTarget(r),this._fsQuad.render(t),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new C7({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new Y(.5,.5)},direction:{value:new Y(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new C7({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};gk.BlurDirectionX=new Y(1,0),gk.BlurDirectionY=new Y(0,1);var _k={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`},vk=class extends ok{constructor(){super(),this.isOutputPass=!0,this.uniforms=b7.clone(_k.uniforms),this.material=new w7({name:_k.name,uniforms:this.uniforms,vertexShader:_k.vertexShader,fragmentShader:_k.fragmentShader}),this._fsQuad=new lk(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},m4.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?e.setRenderTarget(null):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)),this._fsQuad.render(e)}dispose(){this.material.dispose(),this._fsQuad.dispose()}};function yk(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new p8;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=bk(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=bk(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function bk(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?T0:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new Cb(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);var xk=new r3,Sk=new s4,Ck=new p3,wk=new X,Tk=new p6,Ek=new p6,eA=class{parts=[];add(e,t,n,r,i={},a){i.flat&&(e=e.index?e.toNonIndexed():e).computeVertexNormals(),e.computeBoundingBox();let o=e.boundingBox.min.y,s=e.boundingBox.max.y,c=e.attributes.position,l=c.count;Tk.set(r),Ek.set(i.to??r);let u=new Float32Array(l*3),d=new Float32Array(l*3);for(let e=0;e<l;e++){let t=i.to?o4.smoothstep((c.getY(e)-o)/(s-o||1),.1,.9):0;u[e*3]=Tk.r+(Ek.r-Tk.r)*t,u[e*3+1]=Tk.g+(Ek.g-Tk.g)*t,u[e*3+2]=Tk.b+(Ek.b-Tk.b)*t}Sk.setFromEuler(Ck.set(...i.rot??[0,0,0])),e.applyMatrix4(xk.compose(wk.set(...t),Sk,new X(...n)));for(let e=0;e<l;e++)d[e*3]=i.flap?i.flap*Math.max(0,Math.abs(c.getX(e))-(i.pivot??.15)):0,d[e*3+1]=i.sway?i.sway*(a?a[e]:Math.max(0,-c.getZ(e))):0,d[e*3+2]=i.glow??0;return e.setAttribute(`color`,new Cb(u,3)),e.setAttribute(`aAnim`,new Cb(d,3)),e.deleteAttribute(`uv`),e.index||e.setIndex([...Array(l).keys()]),this.parts.push(e),this}ball(e,t,n,r={}){let i=r.seg??14;return this.add(new p7(1,i,Math.max(6,i*.7|0)),e,typeof t==`number`?[t,t,t]:t,n,r)}cone(e,t,n,r,i={}){let a=new h5(1,1,i.seg??9,1);return a.translate(0,.5,0),this.add(a,e,[t,n,t],r,i)}cyl(e,t,n,r,i,a={}){let o=new m5(n,t,1,a.seg??12,1);return o.translate(0,.5,0),this.add(o,e,[1,r,1],i,a)}gem(e,t,n,r,i={}){let a=new m5(.001,1,.35,i.seg??5,1);a.translate(0,.825,0);let o=new m5(1,.6,.65,i.seg??5,1);return o.translate(0,.325,0),this.add(yk([a,o]),e,[t,n,t],r,{flat:!0,...i})}rock(e,t,n,r={}){return this.add(new u7(1,1),e,typeof t==`number`?[t,t,t]:t,n,{flat:!0,...r})}ring(e,t,n,r,i={}){return this.add(new m7(t,n,8,28),e,[1,1,1],r,i)}lathe(e,t,n,r={}){return this.add(new d7(t.map(e=>new Y(...e)),r.seg??18),e,[1,1,1],n,r)}leaf(e,t,n,r,i={}){let a=new p7(1,10,8),o=a.attributes.position;for(let e=0;e<o.count;e++){let t=(o.getY(e)+1)/2;o.setXYZ(e,o.getX(e)*(1-t*.35),t,o.getZ(e)*.12+t*t*(i.bend??0))}return a.computeVertexNormals(),this.add(a,e,[t,n,n],r,i)}tube(e,t,n,r,i={}){let a=new E5(e.map(e=>new X(...e))),o=Math.max(6,e.length*4),s=i.seg??9,c=new h7(a,o,1,s,!1),l=c.attributes.position,u=new Float32Array(l.count),d=new X;for(let e=0;e<=o;e++){a.getPointAt(e/o,d);let r=t+(n-t)*e/o;for(let t=0;t<=s;t++){let n=e*(s+1)+t;u[n]=e/o,l.setXYZ(n,d.x+(l.getX(n)-d.x)*r,d.y+(l.getY(n)-d.y)*r,d.z+(l.getZ(n)-d.z)*r)}}return this.add(c,[0,0,0],[1,1,1],r,i,u)}both(e){return e(1),e(-1),this}eyes(e,t,n,r,i=`#1a1224`,a=0){return this.both(o=>{this.ball([o*e,t,n],[r,r*1.2,r*.7],i,{seg:10,glow:a}),a||this.ball([o*e+r*.3,t+r*.45,n+r*.55],r*.32,`#ffffff`,{seg:6,glow:.8})})}legs(e,t,n,r,i,a,o=a){return this.both(s=>{for(let c of[t,n])this.cyl([s*e,.02,c],i*.8,i,r,a,{seg:8}),this.ball([s*e,i*.55,c+i*.3],[i*1.1,i*.65,i*1.3],o,{seg:8})})}build(){let e=yk(this.parts);return e.computeBoundingSphere(),e.boundingSphere.radius+=1,e}},tA={value:0},nA=`attribute vec3 aAnim; attribute vec4 iAnim; attribute vec3 iGlow; uniform float uTime; varying vec3 vGlow; varying float vFlash;
`,rA=`
  float gt = uTime + iAnim.x * 6.283;
  transformed.y += aAnim.x * sin(gt * FLAP) ;
  transformed.x += aAnim.y * sin(gt * 2.6 - aAnim.y * 1.5);
  float br = sin(gt * 2.1); transformed.y *= 1.0 + BREATH * br; transformed.xz *= 1.0 - BREATH * 0.5 * br;
  transformed.y += HOVER * (1.0 + 0.22 * sin(gt * 1.6));
  float hop = abs(sin(gt * 8.0)) * iAnim.z; transformed.y += hop * 0.16; transformed.x += sin(gt * 8.0) * 0.05 * iAnim.z * transformed.y;
  float kick = sin(iAnim.y * 3.14159); transformed.z += kick * 0.24 * transformed.y; transformed.y *= 1.0 + kick * 0.1;
`;function iA(e={}){let t={FLAP:(e.flap??9).toFixed(2),HOVER:(e.hover??0).toFixed(3),BREATH:(e.breath??.025).toFixed(3)},n=(n,r)=>(n.defines={...n.defines,...t},n.onBeforeCompile=t=>{t.uniforms.uTime=tA,t.vertexShader=nA+t.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>`+rA+`vGlow = ${e.foe?`iGlow * aAnim.z`:`vec3(aAnim.z)`}; vFlash = iAnim.w;`),r&&(t.fragmentShader=`varying vec3 vGlow; varying float vFlash;
`+t.fragmentShader.replace(`#include <emissivemap_fragment>`,`
        totalEmissiveRadiance += ${e.foe?`vGlow * 1.6`:`pow(vColor.rgb, vec3(1.7)) * vGlow * 0.95`} + vec3(1.0, 0.85, 0.7) * vFlash;
        float rim = pow(1.0 - clamp(dot(normalize(vViewPosition), normal), 0.0, 1.0), 3.0);
        totalEmissiveRadiance += rim * ${e.foe?`vec3(0.35, 0.2, 0.6)`:`mix(diffuseColor.rgb, vec3(1.0, 0.8, 0.6), 0.4) * ${(e.rim??.42).toFixed(2)}`};`))},n.customProgramCacheKey=()=>JSON.stringify([t,e.foe,r,e.rim]),n);return{mat:n(new T7({vertexColors:!0,roughness:e.rough??.6,metalness:e.metal??0}),!0),depth:n(new E7({depthPacking:a2}),!1)}}var aA=class{max;mesh;n=0;a;g;constructor(e,t,n,r){this.max=n;let i=e.clone();this.a=new yx(new Float32Array(n*4),4),this.g=new yx(new Float32Array(n*3),3),this.a.setUsage(f2),i.setAttribute(`iAnim`,this.a),i.setAttribute(`iGlow`,this.g),this.mesh=new e5(i,t.mat,n),this.mesh.instanceMatrix.setUsage(f2),this.mesh.customDepthMaterial=t.depth,this.mesh.castShadow=!0,this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,this.mesh.count=0,r.add(this.mesh)}begin(){this.n=0}put(e,t,n,r,i,a,o=0,s=0,c=0,l){if(this.n>=this.max)return;let u=this.n++,d=this.mesh.instanceMatrix.array,f=u*16,p=Math.cos(r)*i,m=Math.sin(r)*i;d[f]=p,d[f+1]=0,d[f+2]=-m,d[f+3]=0,d[f+4]=0,d[f+5]=i,d[f+6]=0,d[f+7]=0,d[f+8]=m,d[f+9]=0,d[f+10]=p,d[f+11]=0,d[f+12]=e,d[f+13]=t,d[f+14]=n,d[f+15]=1,this.a.setXYZW(u,a,o,s,c),l&&this.g.setXYZ(u,l.r,l.g,l.b)}end(){this.mesh.count=this.n,this.mesh.visible=this.n>0,this.n&&(this.mesh.instanceMatrix.needsUpdate=!0,this.a.needsUpdate=!0,this.g.needsUpdate=!0)}},oA=(e,t,n)=>e+(t-e)*n,sA=Math.PI*2,cA=(e,t,n,r,i)=>{e.leaf([t,n,r],i,i*3.2,`#ff8a2a`,{to:`#ffe9a0`,glow:1.6}),e.leaf([t,n,r],i,i*3.2,`#ff8a2a`,{to:`#ffe9a0`,glow:1.6,rot:[0,Math.PI/2,0]})},lA=(e,t)=>{let n=`#f3e2c0`,r=[`#c96a4a`,`#b8523d`,`#8f3a34`][t];e.ball([0,.2,.05],[.36,.2,.72],r,{to:`#e8a07a`}).ball([0,.42,.62],[.25,.3,.24],r,{to:`#f0b48a`}),e.both(t=>{e.tube([[t*.1,.6,.68],[t*.17,.85,.78],[t*.2,1,.82]],.045,.03,r),e.ball([t*.2,1.03,.83],.085,`#1a1224`,{seg:9}),e.ball([t*.17,1.07,.9],.03,`#fff`,{seg:6,glow:1})});let i=3+t;for(let t=0;t<i;t++)e.cyl([0,.32+t*.24,-.16],.5-t*.075,.43-t*.075,.27,n,{to:t%2?`#ffd9a0`:`#fff4dc`,seg:18});for(let t=0;t<6;t++){let r=t/6*sA;e.ball([Math.cos(r)*.47,.42-t%3*.05,-.16+Math.sin(r)*.47],[.07,.16,.07],n,{seg:7})}if(cA(e,0,.32+i*.24,-.16,.13+t*.03),t&&e.both(t=>{e.cyl([t*.42,.42,-.3],.13,.1,.42,n,{to:`#fff4dc`}),cA(e,t*.42,.84,-.3,.09)}),t>1){e.ring([0,.62,-.16],.52,.045,`#d9a441`,{rot:[Math.PI/2,0,0],glow:.25});for(let t=0;t<5;t++){let r=Math.PI+(t+.5)/5*Math.PI;e.cyl([Math.cos(r)*.62,.55,-.2+Math.sin(r)*.55],.07,.05,.3,n),cA(e,Math.cos(r)*.62,.85,-.2+Math.sin(r)*.55,.065)}}},uA=(e,t)=>{let n=[`#b98b5a`,`#9a7048`,`#6e5a3e`][t],r=`#ecd9b0`;e.ball([0,.72,-.08],[.31,.3,.5],n,{to:`#d3ab74`}).legs(.18,.24,-.38,.55,.085,n,`#4b3626`),e.ball([0,.72,.3],[.2,.26,.16],r),e.tube([[0,.82,.3],[0,1.05,.42],[0,1.18,.46]],.17,.14,n),e.ball([0,1.26,.52],[.22,.21,.24],n,{to:`#d3ab74`}).ball([0,1.2,.72],[.11,.1,.12],r).ball([0,1.24,.83],.04,`#2a1b16`,{seg:7}).eyes(.16,1.3,.66,.062),e.both(t=>e.leaf([t*.18,1.36,.46],.09,.3,`#7fbf5a`,{to:`#b8e07a`,rot:[0,0,-t*1.15]})),e.both(n=>{let r=.35+t*.3;e.tube([[n*.09,1.42,.48],[n*(.2+t*.08),1.42+r*.5,.4],[n*(.17+t*.16),1.42+r,.42]],.045,.02,`#7a5a3a`);for(let i=0;i<=t+1;i++){let a=(i+1)/(t+2),o=1.42+r*a,s=n*oA(.14,.2+t*.16,a);e.tube([[s,o,.42],[s+n*.12,o+.08,.36],[s+n*.2,o+.2,.36]],.028,.012,`#7a5a3a`),e.ball([s+n*.2,o+.24,.36],.08+t*.025,`#5fae48`,{to:`#b6ea7c`,seg:8}),t&&e.ball([s+n*.1,o+.18,.44],.05,`#ffb3cf`,{seg:7,glow:.4})}});for(let n=0;n<3+t*3;n++)e.ball([Math.sin(n*2.4)*.2,.96-n%3*.02,-.4+n*.09],.11,`#4f9a43`,{to:`#9ada68`,seg:8});e.leaf([0,.8,-.52],.12,.3+t*.12,`#5fae48`,{to:`#b6ea7c`,rot:[-1,0,0],sway:.15})},dA=(e,t)=>{let n=`#8d9c74`,r=[`#b7a88c`,`#a3947c`,`#8f8474`][t];e.legs(.42,.36,-.36,.26,.15,n),e.ball([0,.34,0],[.58,.18,.62],`#6d6350`);for(let n=0;n<=1+t;n++){let t=.62-n*.14,i=9-n*2;for(let a=0;a<i;a++){let o=a/i*sA+n*.4;e.rock([Math.cos(o)*t,.46+n*.2,Math.sin(o)*t],[.2,.14,.17],r,{rot:[0,o*3,0],to:`#d8cbb0`})}e.cyl([0,.36+n*.2,0],t,t-.05,.22,`#5d8a48`,{to:`#83bd5c`})}let i=.6+(1+t)*.2;if(e.ball([0,.52,.76],[.2,.19,.22],n,{to:`#b5c795`}).eyes(.14,.58,.88,.055).ball([0,.4,.62],[.13,.13,.2],n),e.cone([0,.38,-.6],.08,.26,n,{rot:[-1.8,0,0],sway:.1}),!t)e.leaf([0,i-.02,0],.08,.3,`#5fae48`,{to:`#c6f08a`}).leaf([.02,i-.02,0],.08,.24,`#5fae48`,{to:`#c6f08a`,rot:[0,0,-.8]});else{e.cyl([0,i-.08,0],.07,.05,.36+t*.12,`#7a5a3a`);for(let n=0;n<4+t;n++){let r=n*2.4;e.ball([Math.cos(r)*.17,i+.34+t*.13+n%2*.12,Math.sin(r)*.17],.2,`#4b9448`,{to:`#a4dc6c`,seg:9})}}t>1&&e.both(t=>{e.cyl([t*.46,.5,-.2],.12,.11,.62,r,{seg:6,flat:!0}),e.cone([t*.46,1.12,-.2],.17,.2,`#b0563f`,{seg:6}),e.ball([t*.46,.95,-.08],.05,`#ffd27a`,{glow:1.6,seg:6})})},fA=(e,t)=>{let n=[`#fff3c9`,`#f8e08c`,`#e8c24a`][t],r=`#c9743a`;e.legs(.2,.22,-.28,.4,.085,`#51465e`,`#352c40`);for(let t=0;t<13;t++){let r=1-t/12*1.5,i=Math.sqrt(Math.max(.1,1-r*r)),a=t*2.4;e.ball([Math.cos(a)*i*.27,.68+r*.2,-.05+Math.sin(a)*i*.36],.24,n,{to:`#fffdf0`,seg:9})}if(e.ball([0,.86,.48],[.21,.24,.21],`#5c5070`,{to:`#7a6c92`}).eyes(.13,.91,.63,.06,`#fff2a0`,.7).ball([0,1.08,.4],[.2,.13,.17],n,{seg:9}),e.both(n=>{let i=1.6+t*.7,a=[];for(let e=0;e<=14;e++){let r=e/14*i*Math.PI,o=.21+t*.05-e*.008;a.push([n*(.2+e*(.016+t*.008)),.95+t*.04+Math.sin(r+1.3)*o,.36-Math.cos(r+1.3)*o])}e.tube(a,.075+t*.015,.035,r,{to:`#ffb877`,glow:.12}),e.ball(a[14],.06+t*.02,`#fff27a`,{glow:2,seg:8})}),t)for(let n=0;n<2+t;n++)e.ring([0,.72,.12-n*.24],.42+(t>1?.04:0),.03,r,{glow:.3,to:`#ffb877`});t>1&&e.both(t=>{e.cyl([t*.17,1,-.2],.05,.04,.42,`#51465e`),e.ball([t*.17,1.5,-.2],.12,`#fff27a`,{glow:1.8,seg:10})}),e.ball([0,.72,-.5],.13,n,{seg:8,sway:.1})},pA=(e,t)=>{let n=[`#7a6a8a`,`#5f6a96`,`#46588e`][t],r=`#e6e2f0`,i=`#58c8ff`;e.legs(.19,.3,-.34,.2,.085,n),e.tube([[0,.36,-.5],[0,.4,-.1],[0,.46,.3],[0,.68,.5]],.25,.18,n,{seg:12}),e.ball([0,.38,-.05],[.24,.2,.4],r).ball([0,.84,.56],[.25,.22,.23],n,{to:`#a79ac0`}).ball([0,.77,.74],[.15,.1,.1],r).ball([0,.83,.83],[.05,.035,.04],`#241a2c`,{seg:7}).eyes(.14,.91,.73,.055),e.both(t=>{e.ball([t*.21,1,.48],.07,n,{seg:8}),e.tube([[t*.12,.76,.79],[t*.3,.78,.8]],.012,.006,`#fff`,{seg:4})}),e.tube([[0,.36,-.45],[0,.32,-.8],[0,.42,-1.1-t*.15]],.17,.07,n,{sway:.28}),e.leaf([0,.4,-1-t*.15],.15+t*.05,.42+t*.12,i,{to:`#d4f6ff`,rot:[-1,0,0],sway:.28,glow:.5}),e.tube([[0,1.05,.5],[0,.94,.3],[0,.66,.08],[0,.62,-.45]],.05+t*.03,.09,i,{to:`#bff0ff`,glow:.7});for(let n=0;n<=t*2;n++)e.leaf([0,.62+(n<2?.05:0),.12-n*.15],.06,.24+t*.08,i,{to:`#e8fbff`,rot:[-.7,Math.PI/2,0],glow:.6});if(t&&e.both(n=>e.leaf([n*.2,.5,.22],.12,.35+t*.12,i,{to:`#e8fbff`,rot:[-.6,0,-n*1.1],glow:.5,flap:.1})),t>1){e.ring([0,1.1,.42],.3,.035,`#d4f6ff`,{rot:[1.2,0,0],glow:1});for(let t=0;t<5;t++){let n=t/5*sA;e.ball([Math.cos(n)*.32,1.13+Math.sin(n)*.08,.42+Math.sin(n)*.3],.055,`#fff`,{glow:.9,seg:7})}}},mA=(e,t)=>{let n=[`#fff7e8`,`#fdeecb`,`#ffe3a3`][t],r=`#e2c8a8`;if(e.ball([0,.4,-.08],[.3,.34,.36],r,{to:n}).ball([0,.86,.14],[.26,.25,.24],n,{to:`#fffdf6`}).eyes(.15,.88,.33,.065,`#5a2d5c`).ball([0,.8,.38],.035,`#ff9db0`,{seg:7}),e.both(i=>{e.ball([i*.2,.12,.12],[.1,.1,.2],n,{seg:9}),e.ball([i*.25,.26,-.18],[.14,.22,.22],r,{to:n,seg:9}),e.leaf([i*.1,1.04,.08],.11,.6+t*.16,r,{to:n,rot:[-.25,0,-i*(.18+t*.1)],bend:-.2}),e.leaf([i*.1,1.08,.115],.06,.48+t*.14,`#ffc48a`,{to:`#ffe9b0`,rot:[-.25,0,-i*(.18+t*.1)],bend:-.2,glow:.5})}),e.ball([0,.42,-.45],.14,`#fff`,{seg:9}),e.ring([0,1.42+t*.1,-.12],.25+t*.1,.03,`#ffdf7a`,{rot:[1.25,0,0],glow:1.5}),t){e.ball([0,.56,.16],[.24,.16,.2],`#fff`,{seg:10});for(let n=0;n<6;n++){let r=n/6*sA;e.cone([Math.cos(r)*(.27+t*.09),1.42+t*.1+Math.sin(r)*.09,-.12+Math.sin(r)*.3],.04,.16,`#ffe9a0`,{glow:1.3,rot:[0,0,-Math.cos(r)]})}}t>1&&e.both(t=>{for(let n=0;n<4;n++)e.leaf([t*.22,.6,-.12],.12,.75-n*.1,`#ffd98a`,{to:`#fffbe8`,rot:[-.45,0,-t*(.7+n*.32)],glow:.35,flap:.12,pivot:.25})})},hA=(e,t)=>{let n=[`#3a2f5c`,`#2c2450`,`#1d1840`][t],r=`#6a55b0`,i=`#c79bff`;e.legs(.16,.24,-.3,.42,.07,n),e.ball([0,.56,-.04],[.23,.22,.45],n,{to:r}).ball([0,.9,.38],[.27,.23,.22],n,{to:r}),e.both(r=>{e.ball([r*.13,.93,.56],[.06,.08,.04],`#eaff8a`,{glow:1.1,seg:9}),e.ball([r*.13,.93,.597],[.018,.06,.01],`#140e26`,{seg:6}),e.cone([r*.17,1.02,.36],.1,.3+t*.08,n,{to:i,rot:[0,0,-r*.25]})});let a=1+t;for(let t=0;t<a;t++){let o=(t-(a-1)/2)*.4;e.tube([[0,.62,-.42],[o*.6,.75,-.72],[o,1.15,-.78],[o*1.3,1.4,-.62]],.085,.05,n,{to:r,sway:.2}),e.ball([o*1.3,1.44,-.6],[.1,.13,.1],i,{glow:.9,sway:.4,seg:8})}for(let t=0;t<4;t++)e.ball([Math.sin(t*2.6)*.34,.03,Math.cos(t*2.6)*.38],[.17-t*.02,.025,.15],n,{seg:9});if(t&&e.both(t=>{for(let n=0;n<3;n++)e.ball([t*.21,.62-n*.03,.15-n*.2],[.03,.07,.05],i,{glow:1.2,seg:6})}),t>1){e.ball([0,.98,.58],[.05,.07,.03],`#ffcf7a`,{glow:1.8,seg:8}),e.ring([0,.72,.24],.27,.045,`#ffcf7a`,{rot:[.5,0,0],glow:.8});for(let t=0;t<5;t++)e.cone([0,.75-Math.abs(t-2)*.02,.12-t*.13],.07,.24,r,{rot:[-.7,0,0]})}},gA=(e,t,n,r,i,a,o,s,c,l,u=0)=>{for(let d=0;d<i;d++)e.leaf([t*.18,n,r-d*.07],o,a*(1-d/i*.45),s,{to:c,rot:[-.25-d*.18,0,-t*(1.25+d*.13)],flap:l,pivot:.2,glow:u})},_A=[{fn:lA},{fn:uA},{fn:dA},{fn:fA},{fn:pA},{fn:mA},{fn:hA},{fn:(e,t)=>{let n=[`#4a3f4c`,`#5a3a3a`,`#6b2c2a`][t];e.ball([0,.5,0],[.25,.27,.35],n,{to:`#7d6468`}).ball([0,.46,.12],[.2,.21,.26],`#ff9a4a`,{to:`#ffd08a`,glow:.25}).ball([0,.84,.22],[.21,.2,.2],n,{to:`#7d6468`}).eyes(.13,.88,.36,.05).cone([0,.82,.38],.07,.2,`#ffc04a`,{rot:[Math.PI/2,0,0]}),e.both(r=>{gA(e,r,.62,.06,4+t,.65+t*.22,.1,n,`#ff8a3a`,.5,.35),e.tube([[r*.09,.27,.02],[r*.1,.02,.08]],.025,.02,`#ffc04a`,{seg:5})});for(let r=0;r<3+t;r++)e.leaf([0,.5,-.28],.08,.4+t*.2,n,{to:`#ffb04a`,rot:[-1.6,(r-(2+t)/2)*.32,0],sway:.12,glow:.4});for(let n=0;n<2+t;n++)e.leaf([0,.98,.18-n*.05],.045,.2+t*.1,`#ff7a2a`,{to:`#ffe08a`,rot:[-.4-n*.35,0,0],glow:1.2})},flap:13,hover:[.35,.5,.7]},{fn:(e,t)=>{let n=[`#c7506a`,`#9b4a9a`,`#5b4bb0`][t],r=`#f4e6d0`,i=.5+t*.08;e.both(t=>{e.ball([t*.17,.09,.05],[.13,.1,.18],`#cdb596`,{seg:9}),e.ball([t*.35,.42,.08],[.08,.13,.08],r,{seg:8})}),e.lathe([0,.08,0],[[0,0],[.27,.02],[.32,.18],[.24,.42],[.2,i+.1]],r,{to:`#fffaf0`}).eyes(.11,.42,.265,.05).ball([0,.33,.29],[.05,.025,.02],`#8a4a4a`,{seg:6});let a=(t,n,r)=>{e.lathe([0,t,0],[[.05,0],[n*.9,-.05],[n,.03],[n*.93,.2],[n*.6,.4],[n*.2,.49],[0,.5]],r,{to:`#ff9aa8`,seg:22});for(let r=0;r<8;r++){let i=r*2.4,a=.35+r%3*.24;e.ball([Math.cos(i)*n*a*1.02,t+.5*Math.sqrt(1-a*a),Math.sin(i)*n*a*1.02],[.08,.04,.08],`#fff2c8`,{seg:7,glow:.35})}};a(.08+i,.55+t*.09,n),t&&a(.42+i,.33+t*.06,n),t>1&&a(.76+i,.22,n);for(let n=0;n<t*3;n++){let t=n*2.1+.8;e.cyl([Math.cos(t)*.42,0,Math.sin(t)*.42],.03,.025,.2,r,{seg:6}),e.ball([Math.cos(t)*.42,.22,Math.sin(t)*.42],[.1,.07,.1],`#8affc8`,{glow:.8,seg:8})}}},{fn:(e,t)=>{let n=[`#6b5a52`,`#5a4a4c`,`#463c46`][t];if(e.ball([0,.42,-.05],[.4,.4,.42],n,{to:`#94807a`}).ball([0,.36,.16],[.28,.28,.26],`#d9c4a8`).ball([0,.72,.2],[.27,.23,.26],n,{to:`#94807a`}).cone([0,.68,.4],.12,.2,`#d9a890`,{rot:[Math.PI/2,0,0]}).ball([0,.68,.6],.07,`#ff8fa3`,{seg:8}).eyes(.13,.78,.4,.035),e.both(r=>{e.ball([r*.4,.4,.18],[.13,.2,.14],n,{seg:9});for(let n=0;n<3;n++)e.cone([r*(.38+(n-1)*.1),.24,.26],.055+t*.012,.32+t*.12,`#cfd4de`,{rot:[2,0,0],flat:!0,seg:5});e.ball([r*.18,.07,.12],[.13,.08,.2],`#d9a890`,{seg:8})}),e.lathe([0,.84,.14],[[.3,0],[.27,.03],[.22,.16],[0,.24]],`#d99a3a`,{to:`#ffd27a`}).ball([0,.95,.38],.075,`#fff3b0`,{glow:1.8,seg:9}),t)for(let n=0;n<4+t*2;n++){let r=Math.PI+n/(3+t*2)*Math.PI;e.rock([Math.cos(r)*.32,.6+n%2*.12,-.08+Math.sin(r)*.34],.13+t*.03,`#8d8796`,{to:`#c5bfcf`})}t>1&&e.both(t=>{e.rock([t*.42,.72,0],[.24,.18,.24],`#8d8796`,{to:`#d5cfdf`}),e.gem([t*.42,.8,0],.09,.32,`#ffb05a`,{glow:.8,rot:[0,0,-t*.4]})})}},{fn:(e,t)=>{let n=[`#8b86c4`,`#7168b8`,`#54489e`][t];e.lathe([0,.55,0],[[.02,.02],[.36,-.04],[.45,.06],[.42,.26],[.27,.44],[0,.52]],n,{to:`#e6e0ff`,seg:22}).eyes(.15,.7200000000000001,.41,.06);for(let n=0;n<9+t*2;n++){let r=n/(9+t*2)*sA;e.ball([Math.cos(r)*.4,.5700000000000001,Math.sin(r)*.4],.13+t*.015,`#cfc9ef`,{to:`#fff`,seg:8})}for(let n=0;n<5+t;n++){let r=n/(5+t)*sA+.3;e.tube([[Math.cos(r)*.22,.55,Math.sin(r)*.22],[Math.cos(r)*.22*1.3,.35000000000000003,Math.sin(r)*.22*1.3],[Math.cos(r)*.22*.8,.15000000000000002,Math.sin(r)*.22*.8],[Math.cos(r)*.22*1.4,-.06999999999999995-t*.1,Math.sin(r)*.22*1.4]],.035,.015,`#ffe45a`,{glow:1.3,sway:.12,seg:5})}if(t)for(let t=0;t<8;t++){let n=t/8*sA;e.ball([Math.cos(n)*.26,1.01+t%2*.06,Math.sin(n)*.26],.16,`#cfc9ef`,{to:`#fff`,seg:8})}if(t>1){e.ring([0,.73,0],.62,.03,`#ffe45a`,{rot:[1.35,0,0],glow:1.6});for(let t=0;t<4;t++){let n=t/4*sA;e.gem([Math.cos(n)*.24,1.11,Math.sin(n)*.24],.06,.4,`#fff27a`,{glow:1.6,rot:[Math.sin(n)*.4,0,-Math.cos(n)*.4]})}}},hover:[.45,.55,.65]},{fn:(e,t)=>{let n=[`#ff9fb6`,`#c58ae0`,`#6f9cf0`][t],r=[`#ff5f8a`,`#ff7ac0`,`#7af0e0`][t];if(e.legs(.25,.2,-.3,.16,.07,n),e.ball([0,.32,-.08],[.27,.24,.46],`#ffe3ea`,{to:n}).ball([0,.52,.4],[.36,.26,.27],`#ffe3ea`,{to:n}).eyes(.25,.58,.56,.05).tube([[-.13,.46,.655],[0,.42,.68],[.13,.46,.655]],.014,.014,`#8a3a5a`,{seg:5}),e.both(n=>{for(let i=0;i<3;i++){let a=.32+t*.12;e.leaf([n*.29,.58+i*.05,.3-i*.05],.07,a,r,{to:`#fff`,rot:[-.3,0,-n*(1.6-i*.5)],glow:.45,flap:.12}),t&&e.ball([n*(.3+Math.sin(1.6-i*.5)*a),.6+i*.05+Math.cos(1.6-i*.5)*a,.2-i*.05],.045,`#fffbd0`,{glow:1.3,seg:7,flap:.12})}}),e.leaf([0,.36,-.42],.17,.62+t*.18,n,{to:r,rot:[-1.45,Math.PI/2,0],sway:.25}),t)for(let n=0;n<4;n++)e.leaf([0,.5,.05-n*.14],.07,.24+t*.08,r,{to:`#fff`,rot:[-.5,Math.PI/2,0],glow:.4});if(t>1){e.lathe([0,.76,.36],[[.2,0],[.24,.12],[.18,.06],[0,.06]],`#ffd98a`,{glow:.5});for(let t=0;t<5;t++){let n=t/5*sA;e.ball([Math.cos(n)*.23,.92,.36+Math.sin(n)*.23],.05,`#fff`,{glow:.8,seg:7})}}}},{fn:(e,t)=>{let n=[`#c79a3a`,`#d9a62e`,`#f0b52a`][t];if(e.both(t=>{for(let n=0;n<3;n++)e.tube([[t*.25,.3,.22-n*.24],[t*.5,.36,.26-n*.28],[t*.58,.02,.3-n*.32]],.045,.025,`#5a3d2a`,{seg:6});e.ball([t*.16,.42,-.12],[.24,.27,.42],`#8a5a1e`,{to:n})}),e.ball([0,.38,.28],[.3,.22,.2],`#8a5a1e`,{to:n}).ball([0,.36,.5],[.2,.17,.16],`#5a3d2a`,{to:`#9a7040`}).eyes(.12,.42,.6,.05),e.both(t=>e.tube([[t*.07,.48,.6],[t*.16,.68,.72],[t*.27,.72,.72]],.025,.015,`#5a3d2a`,{seg:5})),e.ball([0,.78+t*.06,-.08],.13+t*.06,`#ffd23a`,{to:`#fffbd0`,glow:1.5}),t){e.both(n=>{e.leaf([n*.14,.62,-.1],.2,.8+t*.2,`#ffe9a8`,{to:`#fff`,rot:[-.9,0,-n*.95],flap:.2,glow:.35}),e.cone([n*.1,.46,.58],.05,.3+t*.1,`#ffd98a`,{rot:[.7,0,-n*.3]})});for(let n=0;n<8;n++){let r=n/8*sA;e.cone([Math.cos(r)*(.2+t*.06),.84+Math.sin(r)*(.2+t*.06),-.08],.045,.17,`#ffe27a`,{rot:[0,0,r-Math.PI/2],glow:1.2})}}t>1&&e.ring([0,.9,-.08],.46,.025,`#fff0b0`,{glow:1.6})},flap:26,metal:.45,rough:.35},{fn:(e,t)=>{let n=[`#8573a8`,`#6d58a0`,`#483a86`][t];e.ball([0,.5,-.06],[.15,.17,.34],`#4c3f6a`,{to:`#a795cc`}).ball([0,.6,.2],[.21,.18,.18],`#efe6ff`).ball([0,.72,.36],[.17,.16,.15],`#cbbce6`,{to:`#fff`}).eyes(.1,.74,.46,.06,`#ff6fb0`,.5),e.both(r=>{e.leaf([r*.1,.56,.06],.32,.78+t*.24,n,{to:`#d8b8ff`,rot:[-.15,0,-r*1.15],flap:.55}),e.leaf([r*.1,.5,-.12],.26,.58+t*.2,n,{to:`#ff9ad0`,rot:[-.75,0,-r*1.7],flap:.45});let i=.55+t*.17;e.ball([r*(.1+i*.91),.56+i*.41,.03],[.1+t*.02,.1+t*.02,.06],`#ffe08a`,{glow:1.4,flap:.55,seg:9});for(let t=0;t<4;t++)e.leaf([r*(.06+t*.05),.86+t*.05,.38+t*.02],.03,.16,`#efe6ff`,{rot:[.3,0,-r*(.2+t*.4)]})}),t&&e.both(n=>e.tube([[n*.08,.42,-.3],[n*.16,.24,-.6],[n*.3,.1,-.8-t*.15]],.04,.015,`#ff9ad0`,{sway:.2,glow:.5,seg:6})),t>1&&(e.tube([[-.22,1,.3],[0,1.18,.3],[.22,1,.3]],.03,.03,`#ffe08a`,{glow:1.4}),e.ball([0,1.22,.3],.07,`#fff`,{glow:1.6,seg:8}))},flap:7,hover:[.4,.5,.6]},{fn:(e,t)=>{let n=[`#c2714a`,`#a95a3e`,`#8a4636`][t];e.both(r=>{e.cyl([r*.24,0,0],.17,.14,.26,`#7d4232`),e.tube([[r*.44,.62,.05],[r*.68,.45,.14],[r*.66,.26,.26]],.1,.13+t*.03,n),e.rock([r*.66,.22,.3],.17+t*.05,`#7d4232`,{to:`#b56a4c`})}),e.lathe([0,.2,0],[[0,0],[.42,.02],[.53,.25],[.5,.55],[.3,.85],[.17,.98],[.22,1.12],[.14,1.08]],n,{to:`#e2a07a`,seg:20}),e.ball([0,.52,.42],[.25,.2,.14],`#ff7a1a`,{to:`#fff0a0`,glow:1.7});for(let t=0;t<4;t++)e.cyl([-.18+t*.12,.35,.545-Math.abs(t-1.5)*.025],.02,.02,.34,`#3a2420`,{seg:6});e.eyes(.15,.87,.39,.06,`#ffd23a`,1),cA(e,0,1.24,0,.13+t*.04);for(let t=0;t<3;t++)e.ring([0,.34+t*.3,0],[.525,.53,.42][t],.03,`#5fb0b0`,{rot:[Math.PI/2,0,0],glow:.1});if(t&&e.both(t=>{e.lathe([t*.42,.78,-.12],[[.1,0],[.17,.12],[.1,.3],[.13,.34]],n,{to:`#e2a07a`}),cA(e,t*.42,1.12,-.12,.09)}),t>1)for(let t=0;t<6;t++){let n=t/6*sA;e.rock([Math.cos(n)*.52,.3,Math.sin(n)*.52],.12,`#5a2f28`),e.gem([Math.cos(n)*.3,1.02,Math.sin(n)*.3],.055,.28,`#ffb04a`,{glow:1,rot:[Math.sin(n)*.6,0,-Math.cos(n)*.6]})}}},{fn:(e,t)=>{let n=[`#5f9a4a`,`#477e40`,`#2f6340`][t],r=.95+t*.2,i=[];for(let e=0;e<=16;e++){let t=e/16,n=t*sA*1.35+2,a=oA(.5,.14,t);i.push([Math.cos(n)*a,.12+t*t*r,Math.sin(n)*a-.1])}i.push([0,r+.22,.12],[0,r+.26,.34]),e.tube(i,.09,.16,n,{to:`#a8d870`,seg:10}),e.ball([0,r+.27,.42],[.21,.17,.27],n,{to:`#b8e47c`}).eyes(.14,r+.34,.55,.05,`#ffe04a`,.8);for(let n=2;n<16;n+=2){let[r,a,o]=i[n];e.cone([r*1.12,a+.08,o*1.12],.04,.17+t*.05,`#e8d8a8`,{rot:[o*1.4,0,-r*1.4],seg:6}),e.leaf([r,a,o],.08,.22+t*.05,`#68b850`,{to:`#c8f088`,rot:[o*3+.5,n,-r*3]})}let a=5+t*2;for(let n=0;n<a;n++){let i=n/a*sA;e.leaf([0,r+.27,.24],.11,.32+t*.12,`#e0508a`,{to:`#ffc0d8`,rot:[Math.PI/2-1.1*Math.cos(i)-1.57,0,-Math.sin(i)*1.3],glow:.2})}t&&e.both(t=>e.tube([[t*.1,r+.4,.4],[t*.22,r+.6,.3],[t*.2,r+.85,.36]],.04,.012,`#e8d8a8`)),t>1&&e.both(t=>{for(let n=0;n<3;n++)e.leaf([t*.12,r*.72,-.05],.15,.8-n*.14,`#4f9a43`,{to:`#d0f58a`,rot:[-.4,0,-t*(.9+n*.4)],flap:.15})})}},{fn:(e,t)=>{let n=[`#a07a92`,`#8a6a98`,`#6e5a98`][t],r=[`#ffc58a`,`#8af0e0`,`#ff9ae0`];e.ball([0,.36,0],[.48,.24,.38],n,{to:`#dcb8c8`}),e.both(i=>{for(let t=0;t<3;t++)e.tube([[i*.35,.34,.12-t*.18],[i*.66,.42,.14-t*.24],[i*.76,0,.16-t*.3]],.05,.022,n,{seg:6});e.tube([[i*.36,.36,.25],[i*.62,.4,.42],[i*.5,.42,.66]],.07,.09,n),e.gem([i*.5,.42,.62],.13+t*.04,.42+t*.12,r[0],{rot:[1.35,0,i*.3],glow:.25}),e.gem([i*.4,.38,.66],.07+t*.02,.3+t*.08,r[0],{rot:[1.45,0,i*.1],glow:.25}),e.cyl([i*.12,.52,.3],.025,.025,.18,n,{seg:6}),e.ball([i*.12,.73,.31],.075,`#1a1224`,{seg:9}),e.ball([i*.12+.02,.77,.37],.025,`#fff`,{glow:1,seg:6})});let i=4+t*3;for(let n=0;n<i;n++){let a=n*2.4,o=Math.sqrt(n/i)*.36;e.gem([Math.cos(a)*o,.48,-.08+Math.sin(a)*o*.8],.11-o*.08+t*.02,.62+t*.28-o*1.1,r[n%3],{rot:[Math.sin(a)*o*1.5,a,-Math.cos(a)*o*1.5],glow:.35+t*.12,to:`#fff`})}},rough:.3},{fn:(e,t)=>{let n=[`#4c5a8a`,`#3d4c86`,`#30387a`][t];e.ball([0,.52,-.02],[.22,.2,.26],n,{to:`#8a9ad0`}).ball([0,.46,-.38],[.24+t*.03,.23+t*.03,.32+t*.05],`#ffe23a`,{to:`#fffcd0`,glow:1.5,sway:.1}).ball([0,.62,.28],[.21,.2,.18],`#c98f3a`,{to:`#ffd98a`}).ball([0,.62,.36],[.15,.14,.13],`#eaffff`,{glow:.25}).eyes(.07,.63,.47,.035);for(let r=0;r<2;r++)e.ring([0,.46,-.3-r*.18],.245-r*.035+t*.03,.025,n);e.both(r=>{e.leaf([r*.1,.68,.02],.15,.66+t*.2,`#d8f4ff`,{to:`#fff`,rot:[-.5,0,-r*1.1],flap:.35,glow:.3}),e.leaf([r*.1,.66,-.08],.12,.5+t*.16,`#d8f4ff`,{to:`#fff`,rot:[-.9,0,-r*1.35],flap:.35,glow:.3}),e.tube([[r*.07,.8,.3],[r*.13,1,.38],[r*.22,1.08,.46]],.018,.012,n,{seg:5}),e.ball([r*.22,1.09,.47],.05+t*.012,`#fff27a`,{glow:2,seg:8});for(let t=0;t<3;t++)e.tube([[r*.13,.42,.12-t*.12],[r*.28,.3,.14-t*.14],[r*.24,.16,.16-t*.14]],.022,.012,n,{seg:5})}),t&&e.cone([0,.76,.34],.07,.36+t*.16,`#c98f3a`,{to:`#fff27a`,rot:[.75,0,0],glow:.4}),t>1&&e.both(t=>{e.ball([t*.2,.66,-.05],[.14,.12,.22],`#c98f3a`,{to:`#ffd98a`}),e.gem([t*.22,.74,-.05],.055,.34,`#fff27a`,{glow:1.6,rot:[-.4,0,-t*.6]})})},flap:34,hover:[.4,.45,.5]},{fn:(e,t)=>{let n=[`#5f8fc8`,`#4a78b8`,`#365f9e`][t];e.ball([0,.72,.08],[.42,.36,.62],`#eaf4ff`,{to:n}).tube([[0,.72,-.35],[0,.78,-.75],[0,.98,-1]],.27,.08,n,{sway:.1}).eyes(.36,.72,.42,.05),e.both(r=>{e.leaf([r*.04,.96,-.98],.14,.42+t*.08,n,{to:`#b8dcff`,rot:[-.9,0,-r*1.1],sway:.1}),e.leaf([r*.36,.62,.12],.13,.46+t*.12,n,{to:`#b8dcff`,rot:[-.4,0,-r*1.95],flap:.3,pivot:.35})});let r=10+t*5;for(let n=0;n<r;n++){let i=n/r*sA;e.ball([Math.cos(i)*(.44+n%3*.07),.4+n%2*.09,Math.sin(i)*.6],.17+n%3*.035+t*.02,`#b9c4e4`,{to:`#fff`,seg:8})}for(let n=0;n<6+t*3;n++){let t=n*2.4,r=.12+n%4*.1;e.ball([Math.cos(t)*r,.18-n%3*.1,Math.sin(t)*r*1.3],[.025,.07,.025],`#7ad4ff`,{glow:.9,seg:6})}if(e.leaf([0,1.05,.05],.1,.24+t*.16,`#a8e6ff`,{to:`#fff`,glow:.6,bend:.4}).leaf([0,1.05,.05],.1,.24+t*.16,`#a8e6ff`,{to:`#fff`,glow:.6,bend:-.4}),t>1){e.both(t=>e.leaf([t*.2,.98,-.1],.1,.42,n,{to:`#fff`,rot:[-.7,0,-t*.5]}));for(let t=0;t<7;t++){let n=Math.PI*t/6;e.ball([Math.cos(n)*.36,.86+Math.sin(n)*.17,.3],.03,`#fff6b0`,{glow:1.6,seg:6})}}},flap:3,hover:[.35,.45,.6]},{fn:(e,t)=>{let n=[`#5c5474`,`#48416c`,`#2c284c`][t];e.ball([0,.55,0],[.36,.46,.33],n,{to:`#8d82b4`});for(let t=0;t<3;t++)for(let n=-1;n<=1;n++)e.leaf([n*.13+t%2*.05,.62-t*.13,.27],.07,.15,`#cbbfe8`,{rot:[Math.PI,0,0],bend:-.1});if(e.ball([0,.98,.08],[.35,.28,.28],n,{to:`#8d82b4`}).both(r=>{e.ball([r*.145,1,.3],[.15,.15,.06],`#e6dcff`),e.ball([r*.145,1,.345],[.09,.09,.04],`#a24bff`,{glow:1.4}),e.ball([r*.145,1,.38],.035,`#0c0818`,{seg:8}),e.leaf([r*.2,1.17,.08],.09,.26+t*.12,n,{to:`#cbbfe8`,rot:[0,0,-r*.55]}),gA(e,r,.76,.02,3+t,.6+t*.12,.13,n,`#8d82b4`,.05);for(let t=0;t<3;t++)e.cone([r*.14+(t-1)*.05,.08,.12],.025,.12,`#e0b050`,{rot:[1.7,0,0],seg:5})}),e.cone([0,.98,.34],.05,.13,`#e0b050`,{rot:[2.4,0,0]}),t)for(let n=0;n<4+t*2;n++){let r=n/(4+t*2)*sA;e.rock([Math.cos(r)*.68,.72+Math.sin(r*2)*.14,Math.sin(r)*.68],.06+t*.015,`#5a4a8a`,{glow:.3})}t>1&&e.ring([0,.72,0],.82,.018,`#b070ff`,{rot:[1.35,.2,0],glow:1.8}).gem([0,1.24,.12],.07,.26,`#b070ff`,{glow:1.6})},hover:[0,.15,.3]},{fn:(e,t)=>{let n=[`#8adfe0`,`#7ac8ff`,`#a8a0ff`][t],r=`#f4ffff`;e.legs(.14,.22,-.24,.4,.06,n,r),e.ball([0,.55,-.02],[.2,.2,.38],n,{to:r,glow:.2}).ball([0,.62,.26],[.19,.2,.15],r,{glow:.2}).ball([0,.88,.38],[.22,.2,.2],n,{to:r,glow:.2}).cone([0,.83,.5],.1,.22,r,{rot:[Math.PI/2,0,0]}).ball([0,.84,.72],.032,`#2a2244`,{seg:6}).eyes(.12,.92,.53,.048),e.both(i=>e.leaf([i*.13,1,.34],.1,.36+t*.06,n,{to:r,rot:[-.1,0,-i*.35],glow:.3}));let i=1+t*2;for(let n=0;n<i;n++){let r=(n-(i-1)/2)*.42;e.leaf([0,.56,-.32],.17,.95+t*.12,[`#5ad8d0`,`#7a9aff`,`#c88aff`,`#5ad8d0`,`#ff9ae0`][n],{to:`#fff`,rot:[-.85,0,r],bend:-.3,sway:.22,glow:.75})}if(e.leaf([0,1.04,.44],.06,.22+t*.08,`#b0fff0`,{to:`#fff`,glow:1.5}),t>1)for(let t=0;t<5;t++){let n=t/5*sA;e.leaf([Math.cos(n)*.62,.7+Math.sin(n*2)*.12,Math.sin(n)*.62],.05,.18,`#b0fff0`,{to:`#fff`,glow:1.8})}},hover:[.05,.1,.2]},{fn:e=>{for(let t=0;t<9;t++){let n=t/9*sA;e.rock([Math.cos(n)*.78,.16,Math.sin(n)*.78],.24,`#4a3a40`,{to:`#8a7470`})}e.both(t=>{e.tube([[t*.55,.05,-.4],[t*.12,.7,0],[t*-.3,1.25,.2]],.15,.11,`#4a2c22`,{glow:.08,to:`#8a4a2a`}),e.tube([[t*.4,1.15,.1],[t*.85,.9,.3],[t*.9,.5,.6]],.17,.12,`#5a3228`,{to:`#ff8a3a`,glow:.3}),cA(e,t*.9,.46,.62,.17)}),e.ball([0,1,0],[.5,.5,.42],`#ff5a1a`,{to:`#ffb84a`,glow:1}).rock([0,1.05,-.12],[.55,.5,.42],`#4a2c2a`,{to:`#6a3a30`}).ball([0,1.6,.12],[.34,.3,.3],`#4a2c2a`,{to:`#7a4030`}).eyes(.15,1.64,.38,.07,`#fff0a0`,2);for(let t=0;t<9;t++){let n=t/9*Math.PI;e.leaf([Math.cos(n)*.3,1.68,-.02],.14,.5+Math.sin(n)*.45,`#ff6a1a`,{to:`#fff0a0`,rot:[-.25,0,-Math.cos(n)*.8],glow:1.7})}}},{fn:e=>{e.lathe([0,.25,0],[[.5,0],[.42,.3],[.45,.8],[.55,1.15],[.48,1.2],[0,1.14]],`#5a4432`,{to:`#8a6c4a`,seg:11,flat:!0});for(let t=0;t<7;t++){let n=t/7*sA;e.tube([[Math.cos(n)*.35,.5,Math.sin(n)*.35],[Math.cos(n)*.7,.35,Math.sin(n)*.7],[Math.cos(n)*.95,0,Math.sin(n)*.95]],.16,.05,`#5a4432`)}e.eyes(.19,1,.43,.09,`#c8ff7a`,1.8).ball([0,.74,.42],[.2,.07,.08],`#2a1c14`).both(t=>{e.tube([[t*.45,1.05,0],[t*.9,1.1,.2],[t*1.05,.65,.45]],.13,.07,`#5a4432`);for(let n=0;n<4;n++)e.leaf([t*1.05,.65,.45],.09,.32,`#5fae48`,{to:`#c6f08a`,rot:[2.2+n*.3,n,t*.5]})});for(let t=0;t<12;t++){let n=t*2.4,r=.12+t%4*.13;e.cyl([Math.cos(n)*r,1.36,Math.sin(n)*r],.035,.025,.35+t%3*.15,`#7a5a3a`,{seg:5}),e.ball([Math.cos(n)*r*1.2,1.82+t%3*.15,Math.sin(n)*r*1.2],.21,`#3f8a44`,{to:t%3?`#b6ea7c`:`#ffc6dc`,seg:8})}for(let t=0;t<8;t++){let n=t/8*sA;e.ball([Math.cos(n)*.5,1.2+t%2*.2,Math.sin(n)*.5],.05,`#e8ff8a`,{glow:2,seg:6})}}},{fn:e=>{let t=`#7c7a8a`,n=`#c8c4d0`,r=`#ffc06a`,i=(r,i,a,o,s=[0,0,0])=>e.cyl(r,.72,.62,a,t,{to:n,seg:4,flat:!0,rot:s}).parts.at(-1).scale(1,1,1)&&void 0;e.both(a=>{i([a*.42,0,0],1,.7,1),e.gem([a*.95,.55,.2],.27,1.15,t,{to:n,rot:[.1,0,a*-.12]}),e.ball([a*.95,1.1,.42],[.06,.18,.05],r,{glow:1.6})}),e.rock([0,1.15,0],[.75,.62,.5],t,{to:n}).rock([0,1.92,.08],[.42,.34,.36],t,{to:n}).ball([0,1.92,.4],[.24,.055,.06],r,{glow:2}).ring([0,1.15,.46],.24,.035,r,{glow:1.6}).ball([0,1.15,.48],.09,r,{glow:1.8});for(let r=0;r<6;r++){let i=r/6*sA;e.rock([Math.cos(i)*.85,2.15+r%2*.16,Math.sin(i)*.85],.11,t,{to:n})}e.ball([.3,1.72,.1],.2,`#6da050`,{seg:8}).ball([-.4,1.6,-.1],.24,`#6da050`,{seg:8})}},{fn:e=>{let t=`#3c3f7a`,n=`#a8b4ff`,r=`#fff07a`;e.ball([0,1.05,-.05],[.33,.35,.55],t,{to:n}).tube([[0,1.2,.35],[0,1.6,.6],[0,1.95,.45],[0,2.1,.55]],.17,.11,t,{to:n}).ball([0,2.13,.6],[.16,.15,.2],t,{to:n}).cone([0,2.1,.74],.06,.55,r,{rot:[1.65,0,0],glow:.7}).eyes(.11,2.17,.7,.045,r,1.8),e.both(i=>{gA(e,i,1.2,.1,7,1.7,.17,t,n,.35,.12),gA(e,i,1.24,.14,3,1.1,.1,r,`#fff`,.35,1),e.tube([[i*.14,.8,-.05],[i*.16,.45,-.18],[i*.16,0,.02]],.05,.03,r,{seg:6,glow:.3})});for(let n=0;n<5;n++)e.leaf([0,1.05,-.5],.1,1.1,t,{to:r,rot:[-1.5,(n-2)*.25,0],sway:.12,glow:.4}),e.leaf([0,2.2,.5],.04,.6-n*.07,r,{to:`#fff`,rot:[-1-n*.18,0,0],glow:1.5})},flap:3},{fn:e=>{let t=`#2b5a9a`,n=`#8ae8ff`,r=[];for(let e=0;e<=18;e++){let t=e/18,n=t*sA*1.5;r.push([Math.cos(n)*oA(.85,.28,t),.18+t*t*1.35,Math.sin(n)*oA(.85,.28,t)-.1])}r.push([0,1.85,.2],[0,1.95,.5]),e.tube(r,.1,.27,t,{to:`#5aa8e0`,seg:12}).ball([0,1.98,.6],[.31,.25,.4],t,{to:`#5aa8e0`}).ball([0,1.86,.72],[.22,.13,.28],`#d8f4ff`).eyes(.23,2.05,.78,.065,`#d8fff4`,1.7);for(let t=3;t<19;t++)e.leaf([r[t][0],r[t][1]+.1,r[t][2]],.09,.3,n,{to:`#fff`,rot:[r[t][2]*.8,t,-r[t][0]*.8],glow:.7});e.both(t=>{e.leaf([t*.24,2.02,.45],.2,.7,n,{to:`#fff`,rot:[-.7,0,+-t],glow:.5,flap:.12}),e.tube([[t*.12,2.18,.5],[t*.3,2.5,.35],[t*.22,2.8,.5]],.045,.02,`#d8f4ff`)}),e.ball([0,2.75,.45],.24,`#dff6ff`,{to:`#fff`,glow:1.3}).ring([0,2.75,.45],.36,.02,n,{rot:[1.2,0,0],glow:1.5})}},{fn:e=>{let t=`#ffd89a`,n=`#fffaf0`;e.legs(.3,.42,-.5,.75,.13,t,n),e.ball([0,1.02,-.08],[.38,.38,.7],t,{to:n,glow:.1}).ball([0,1.5,.62],[.35,.33,.32],t,{to:n}).ball([0,1.4,.88],[.17,.14,.14],n).ball([0,1.47,1.01],[.06,.04,.04],`#7a4a3a`,{seg:7}).eyes(.17,1.56,.87,.06,`#ff9a2a`,1.4);for(let t=0;t<2;t++)for(let n=0;n<13;n++){let r=n/13*sA+t*.24;e.leaf([Math.sin(r)*.2,1.48+Math.cos(r)*.2,.48-t*.14],.12,.5+t*.22,t?`#ff9a3a`:`#ffc04a`,{to:`#fff6c0`,rot:[0,0,-r],glow:.8,bend:-.25})}e.ring([0,1.5,.1],1.02,.03,`#ffe27a`,{glow:1.8});for(let t=0;t<12;t++){let n=t/12*sA;e.cone([Math.sin(n)*1.05,1.5+Math.cos(n)*1.05,.1],.05,t%2?.16:.32,`#ffe27a`,{rot:[0,0,-n],glow:1.6})}e.tube([[0,1.1,-.7],[0,1.2,-1.1],[0,1.6,-1.25]],.07,.05,t,{sway:.2}).ball([0,1.7,-1.25],[.14,.2,.14],`#ffb03a`,{to:`#fff6c0`,glow:1.2,sway:.12})}},{fn:e=>{let t=`#15112e`,n=`#5a3fa8`;e.lathe([0,.12,0],[[.85,0],[.62,.35],[.42,.95],[.34,1.35],[.16,1.55],[0,1.58]],t,{to:n,seg:13});for(let r=0;r<10;r++){let i=r/10*sA;e.leaf([Math.cos(i)*.72,.4,Math.sin(i)*.72],.2,.42,t,{rot:[Math.PI-Math.sin(i)*.3,0,Math.cos(i)*.3],to:n,sway:.1})}e.ball([0,1.82,.05],[.32,.36,.32],t,{to:`#3a2a78`}).ball([0,1.8,.22],[.22,.27,.18],`#f2ecff`,{glow:.45}).both(r=>{e.ball([r*.09,1.82,.385],[.045,.02,.02],`#2a1c50`,{seg:6});for(let i=0;i<3;i++)e.tube([[r*.25,1.35,0],[r*(.8+i*.08),1.6-i*.35,-.1],[r*(1.05-i*.1),1.05-i*.3,.35]],.09,.03,t,{to:n});e.tube([[r*.15,2.1,0],[r*.42,2.35,-.05],[r*.3,2.65,0]],.05,.015,`#d0b8ff`,{glow:.8})});for(let t=0;t<26;t++){let n=t*2.4,r=t/26,i=oA(.76,.38,r);e.ball([Math.cos(n)*i,.28+r*1.05,Math.sin(n)*i],.022+t%3*.01,`#fff`,{glow:2.2,seg:5})}e.ball([0,2.72,0],.13,`#0a0618`).ring([0,2.72,0],.19,.025,`#d0a0ff`,{glow:2.2,rot:[.3,0,0]})},hover:[.25]}],vA=[1.2,1.36,1.5],yA=(e,t)=>e>=21?1.25:vA[t];function bA(e,t){let n=_A[e],r=new eA;return n.fn(r,t),{geo:r.build(),look:{flap:n.flap,hover:n.hover?.[t]??0,metal:n.metal,rough:n.rough}}}var xA=`#2a2433`,SA=`#6a5a78`,CA=`#ffffff`,wA=(e,t,n,r,i)=>{for(let a=0;a<i;a++){let o=a/i*sA;e.leaf([Math.cos(o)*n*.72,t,Math.sin(o)*n*.72],n*.55,r,xA,{to:SA,rot:[Math.sin(o)*.35,-o+Math.PI/2,0],bend:-.12})}},TA=[e=>{e.ball([0,.5,0],[.24,.3,.24],CA,{glow:1.5}),wA(e,.14,.42,.72,6),e.lathe([0,.76,.04],[[.34,0],[.36,.1],[.2,.34],[0,.4]],xA,{to:SA}).eyes(.11,.78,.3,.055,CA,2.4),e.both(t=>{e.cone([t*.22,1,0],.07,.3,SA,{rot:[-.3,0,-t*.5]}),e.cyl([t*.13,0,0],.09,.07,.26,xA)})},e=>{e.ball([0,.36,0],[.24,.19,.42],xA,{to:SA}).ball([0,.38,-.2],[.17,.17,.2],CA,{glow:1.6}).eyes(.09,.42,.38,.05,CA,2.4),e.both(t=>{for(let n=0;n<4;n++)e.tube([[t*.18,.36,.24-n*.16],[t*.48,.62,.3-n*.22],[t*.62,0,.36-n*.26]],.04,.014,xA,{seg:5,flap:.12,to:SA});e.cone([t*.07,.36,.4],.035,.24,SA,{rot:[1.5,0,t*.2]})})},e=>{e.ball([0,.62,0],[.4,.42,.34],CA,{glow:.9}),wA(e,.24,.62,.72,7),wA(e,.55,.52,.5,6),e.rock([0,1.02,.14],[.28,.22,.26],xA,{to:SA}).eyes(.11,1.03,.37,.045,CA,2.4),e.both(t=>{e.rock([t*.56,.86,0],[.28,.24,.28],xA,{to:SA}),e.tube([[t*.6,.8,0],[t*.74,.5,.14],[t*.66,.2,.28]],.13,.18,xA),e.cyl([t*.24,0,0],.17,.14,.34,xA),e.cone([t*.6,1.02,0],.09,.32,SA,{rot:[0,0,-t*.5]})})},e=>{e.lathe([0,.3,0],[[.02,-.12],[.26,.02],[.3,.3],[.24,.62],[0,.82]],xA,{to:`#8a78b0`}).ball([0,.82,.12],[.16,.19,.14],CA,{glow:1.3});for(let t=0;t<7;t++){let n=t/7*sA;e.tube([[Math.cos(n)*.2,.42,Math.sin(n)*.2],[Math.cos(n)*.32,.2,Math.sin(n)*.32-.1],[Math.cos(n)*.24,-.1,Math.sin(n)*.24-.35]],.08,.015,`#4a3f68`,{sway:.18,seg:6})}e.both(t=>e.tube([[t*.24,.72,0],[t*.5,.62,.2],[t*.4,.5,.48]],.055,.02,xA,{to:`#8a78b0`}))},e=>{e.lathe([0,.05,0],[[.36,0],[.24,.4],[.2,.75],[0,.85]],xA,{to:SA}).ball([0,.98,.05],[.2,.22,.2],xA,{to:SA}).eyes(.08,.99,.22,.04,CA,2.4).cyl([.42,0,.12],.03,.03,1.25,SA,{seg:6}).ring([.42,1.4,.12],.17,.03,SA).ball([.42,1.4,.12],.11,CA,{glow:2.4}).tube([[.2,.7,0],[.42,.65,.1]],.06,.04,xA)},e=>{e.ball([0,.55,0],[.42,.46,.42],CA,{glow:.8}),wA(e,.08,.6,1,6);for(let t=0;t<9;t++){let n=t*2.4,r=.3+t%4*.18;e.ball([Math.cos(n)*.42,r,Math.sin(n)*.42],.09,CA,{glow:1.8,seg:7})}e.both(t=>e.tube([[t*.2,.2,.1],[t*.5,.2,.2],[t*.6,0,.3]],.06,.03,xA))},e=>{e.ball([0,.72,0],[.34,.4,.3],CA,{glow:1.3}),wA(e,.3,.6,.85,8),wA(e,.7,.5,.5,6),e.lathe([0,1.12,.06],[[.26,0],[.28,.12],[.16,.34],[0,.4]],xA,{to:SA}).eyes(.1,1.2,.27,.045,CA,3);for(let t=0;t<7;t++){let n=t/6*Math.PI;e.cone([Math.cos(n)*.24,1.38,-.02],.045,.28+Math.sin(n)*.26,SA,{rot:[-.2,0,-Math.cos(n)*.8]})}e.both(t=>{e.rock([t*.56,1.02,0],[.26,.22,.26],xA,{to:SA}),e.tube([[t*.58,.96,0],[t*.8,.62,.15],[t*.7,.3,.35]],.12,.16,xA),e.cyl([t*.24,0,0],.17,.13,.42,xA);for(let n=0;n<3;n++)e.cone([t*(.62+n*.08),.28,.4],.045,.24,SA,{rot:[2,0,0],seg:5})}),e.ring([0,1.72,-.02],.34,.025,CA,{rot:[1.4,0,0],glow:2})}],EA=new f7(1,1),ej=class{max;mesh;a;b;c;n=0;constructor(e,t,n,r,i=2,a={}){this.max=e;let o=new pS;o.index=EA.index,o.setAttribute(`position`,EA.attributes.position),o.setAttribute(`uv`,EA.attributes.uv);let s=()=>{let t=new yx(new Float32Array(e*4),4);return t.setUsage(f2),t};o.setAttribute(`a`,this.a=s()),o.setAttribute(`b`,this.b=s()),o.setAttribute(`c`,this.c=s()),this.mesh=new e5(o,new C7({vertexShader:`attribute vec4 a,b,c; varying vec2 u; varying vec4 k; varying vec4 q;
`+t,fragmentShader:`varying vec2 u; varying vec4 k; varying vec4 q;
`+n,transparent:!0,depthWrite:!1,blending:i,side:2,...a}),e),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5,r.add(this.mesh)}put(e,t,n,r,i,a,o,s,c,l,u,d){if(this.n>=this.max)return;let f=this.n++;this.a.setXYZW(f,e,t,n,r),this.b.setXYZW(f,i,a,o,s),this.c.setXYZW(f,c,l,u,d)}flush(){this.mesh.count=this.n,this.mesh.visible=this.n>0,this.n&&(this.a.needsUpdate=this.b.needsUpdate=this.c.needsUpdate=!0),this.n=0}},tj=()=>new X,nj=class{quality=1;p=[];bm=[];rg=[];pts;beams;rings;bars;constructor(e){this.pts=new ej(5e3,`void main(){ u = uv*2.0-1.0; k = c; vec4 m = viewMatrix*vec4(a.xyz,1.0); m.xy += position.xy*a.w; gl_Position = projectionMatrix*m; }`,`void main(){ float d = length(u); float s = smoothstep(1.0,0.0,d); gl_FragColor = vec4(k.rgb*(s*s+pow(s,8.0)*1.5)*k.a,1.0); }`,e),this.beams=new ej(900,`void main(){ u = uv*2.0-1.0; k = c; vec3 d = b.xyz-a.xyz; vec3 mid = mix(a.xyz,b.xyz,uv.x); vec3 side = normalize(cross(d, cameraPosition-mid)+vec3(1e-5)); gl_Position = projectionMatrix*viewMatrix*vec4(mid+side*position.y*a.w,1.0); }`,`void main(){ float s = 1.0-abs(u.y); float e = smoothstep(1.0,0.93,abs(u.x)); gl_FragColor = vec4((k.rgb*s*s + vec3(1.0)*pow(s,6.0)*0.8)*k.a*e,1.0); }`,e),this.rings=new ej(400,`void main(){ u = uv*2.0-1.0; k = c; q = b; gl_Position = projectionMatrix*viewMatrix*vec4(a.x+position.x*2.0*a.w, a.y, a.z-position.y*2.0*a.w, 1.0); }`,`void main(){ float d = length(u); float v;
      if (q.x < 0.5) { v = smoothstep(q.y,1.0,d)*smoothstep(1.0,0.96,d); }
      else if (q.x < 1.5) { float a = atan(u.y,u.x); v = smoothstep(0.94,0.97,d)*smoothstep(1.0,0.985,d)*(0.55+0.45*step(0.0,sin(a*28.0+q.y))) + 0.07*step(d,0.97); }
      else if (q.x < 2.5) { vec2 g = abs(u); float m = pow(pow(g.x,6.0)+pow(g.y,6.0),1.0/6.0); v = smoothstep(0.74,0.80,m)*smoothstep(0.90,0.86,m)*0.8 + 0.22*step(m,0.8); }
      else { float a = atan(u.y,u.x)/6.2832+0.5; v = smoothstep(0.78,0.82,d)*smoothstep(1.0,0.96,d)*(0.18+step(a,q.y)); }
      gl_FragColor = vec4(k.rgb*v*k.a,1.0); }`,e),this.rings.mesh.renderOrder=3,this.bars=new ej(700,`void main(){ u = uv; k = c; q = b; vec4 m = viewMatrix*vec4(a.xyz,1.0); m.xy += position.xy*vec2(a.w,0.17); m.z += 0.6; gl_Position = projectionMatrix*m; }`,`void main(){ vec2 e = vec2(0.17/q.y*0.2,0.2); if (u.x<e.x||u.x>1.0-e.x||u.y<e.y||u.y>1.0-e.y){ gl_FragColor = vec4(0.04,0.02,0.09,0.75); return; } gl_FragColor = u.x < q.x ? vec4(k.rgb*(0.75+u.y*0.5),1.0) : vec4(0.1,0.07,0.16,0.75); }`,e,1),this.bars.mesh.renderOrder=6}spark(e,t,n,r,i,a,o,s,c,l=1,u=0,d=1.5,f=0){this.p.length<4800&&this.p.push({x:e,y:t,z:n,vx:r,vy:i,vz:a,g:u,s0:o,s1:f||o*.2,t:0,life:s,c,k:l,drag:d})}burst(e,t,n,r,i,a,o,s,c=1,l=5){r=Math.ceil(r*this.quality);for(let u=0;u<r;u++){let r=Math.random()*6.283,u=Math.random()*2-1,d=Math.sqrt(1-u*u),f=i*(.35+Math.random()*.8);this.spark(e,t,n,Math.cos(r)*d*f,Math.abs(u)*f+i*.3,Math.sin(r)*d*f,a*(.6+Math.random()*.8),o*(.6+Math.random()*.7),s,c,l)}}ring(e,t,n,r,i,a,o,s=0){this.rg.push({x:e,y:t,z:n,r0:r,r1:i,t:0,life:a,c:o,kind:s})}beam(e,t,n,r,i){this.bm.length<850&&this.bm.push({a:e.clone(),b:t.clone(),w:n,c:i,t:0,life:r})}bolt(e,t,n,r,i){let a=Math.max(2,Math.ceil(e.distanceTo(t)/.9)),o=e.clone();for(let s=1;s<=a;s++){let c=tj().lerpVectors(e,t,s/a);s<a&&c.add(tj().set(Math.random()-.5,Math.random()-.5,Math.random()-.5).multiplyScalar(.9)),this.beam(o,c,n,r*(.7+Math.random()*.5),i),o=c}}mark(e,t,n,r,i,a,o=0,s=1){this.rings.put(e,t,n,r,a,o,0,0,i.r,i.g,i.b,s)}bar(e,t,n,r,i,a){this.bars.put(e,t,n,r,i,r,0,0,a.r,a.g,a.b,1)}update(e){let t=0;for(let n of this.p){if(n.t+=e,n.t>=n.life)continue;let r=Math.max(0,1-n.drag*e);n.vx*=r,n.vz*=r,n.vy=n.vy*r-n.g*e,n.x+=n.vx*e,n.y+=n.vy*e,n.z+=n.vz*e,n.y<.03&&n.g>0&&(n.y=.03,n.vy*=-.3),this.p[t++]=n;let i=n.t/n.life;this.pts.put(n.x,n.y,n.z,n.s0+(n.s1-n.s0)*i,0,0,0,0,n.c.r,n.c.g,n.c.b,n.k*(1-i*i))}this.p.length=t,t=0;for(let n of this.bm){if(n.t+=e,n.t>=n.life)continue;this.bm[t++]=n;let r=1-n.t/n.life;this.beams.put(n.a.x,n.a.y,n.a.z,n.w*(.5+r*.5),n.b.x,n.b.y,n.b.z,0,n.c.r,n.c.g,n.c.b,r*1.6)}this.bm.length=t,t=0;for(let n of this.rg){if(n.t+=e,n.t>=n.life)continue;this.rg[t++]=n;let r=n.t/n.life,i=1-(1-r)**3;this.rings.put(n.x,n.y,n.z,n.r0+(n.r1-n.r0)*i,n.kind,.55+.35*r,0,0,n.c.r,n.c.g,n.c.b,(1-r)*1.3)}this.rg.length=t,this.pts.flush(),this.beams.flush(),this.rings.flush(),this.bars.flush()}clear(){this.p=[],this.bm=[],this.rg=[]}},rj=1,ij=()=>(rj=rj*16807%0x7fffffff)/0x7fffffff,aj=e=>{rj=e},oj=Math.PI*2,sj=(e,t)=>Math.sin(e*1.7+Math.sin(t*2.3))*.5+Math.sin(t*1.9+Math.sin(e*1.3+2))*.5,cj=e=>e/6*oj,lj=e=>((Math.abs(Math.cos(e))/19.5)**3+(Math.abs(Math.sin(e))/15.5)**3)**(-1/3)*(1+.045*sj(Math.cos(e)*4,Math.sin(e)*4)),uj=e=>26*(1+.05*sj(Math.cos(e)*3+5,Math.sin(e)*3));function dj(e,t,n,r,i){let a=new o6,o=[],s=[],c=[];for(let t=0;t<=14;t++)for(let r=0;r<=160;r++){let i=r/160*oj,a=t/14,l=1-(1-a)*(1-a*.25),u=e(i)*l,d=Math.cos(i)*u,f=Math.sin(i)*u;if(o.push(d,a>.93?-.35*(a-.93)/.07:0,f),s.push(d/n[0]/2+.5,.5-f/n[1]/2),t<14&&r<160){let e=t*161+r;c.push(e,e+1,e+160+1,e+1,e+160+2,e+160+1)}}let l=new p8;l.setAttribute(`position`,new Eb(o,3)),l.setAttribute(`uv`,new Eb(s,2)),l.setIndex(c),l.computeVertexNormals();let u=new gx(l,new T7({map:t,roughness:.95,bumpMap:i??null,bumpScale:2.2}));u.receiveShadow=!0,u.name=`ground`,a.add(u);let d=[],f=[],p=[],m=new p6,h=new p6(`#6e5a5e`),g=new p6(`#2f2748`),_=new p6(`#5d8a48`);for(let t=0;t<=13;t++)for(let n=0;n<=72;n++){let i=n%72/72*oj,a=t/13,o=sj(Math.cos(i)*5+t*.7,Math.sin(i)*5+t*.45),s=t===0?1:(1-a**1.5*.93)*(1+o*.07+(t%3==1?.025:0)),c=e(i)*s;if(d.push(Math.cos(i)*c,-.33-a*r-(t>1&&t<13?o*.7:0)-(t>7?Math.max(0,sj(i*5,3))*r*.2*a:0),Math.sin(i)*c),m.copy(h).lerp(g,a).multiplyScalar(.8+.3*((t*7+n*3)%5)/5),t<2&&m.lerp(_,t?.35+o*.3:.9),f.push(m.r,m.g,m.b),t<13&&n<72){let e=t*73+n;p.push(e,e+1,e+72+1,e+1,e+72+2,e+72+1)}}let v=new p8;return v.setAttribute(`position`,new Eb(d,3)),v.setAttribute(`color`,new Eb(f,3)),v.setIndex(p),(v=v.toNonIndexed()).computeVertexNormals(),a.add(new gx(v,new T7({vertexColors:!0,roughness:.95,flatShading:!0}))),a}var fj=1536;function pj(e,t,n){let r=fj/(e*2),i=()=>{let e=document.createElement(`canvas`);e.width=fj,e.height=Math.round(t*2*r);let n=e.getContext(`2d`);return n.translate(fj/2,e.height/2),n.scale(r,r),n},a=i(),o=i();n(a,o,r);let s=new c5(a.canvas),c=new c5(o.canvas);return s.colorSpace=o2,s.anisotropy=8,c.anisotropy=4,[s,c]}var mj=(e,t,n,r,i)=>{let a=e.createRadialGradient(t,n,0,t,n,r);a.addColorStop(0,i),a.addColorStop(1,i.replace(/[\d.]+\)$/,`0)`)),e.fillStyle=a,e.fillRect(t-r,n-r,r*2,r*2)};function hj(e,t,n,r){e.fillStyle=`#4b8a3a`,e.fillRect(-n,-r,n*2,r*2),t.fillStyle=`#707070`,t.fillRect(-n,-r,n*2,r*2);let i=[`rgba(108,176,62,0.5)`,`rgba(38,98,58,0.5)`,`rgba(140,186,60,0.35)`,`rgba(30,88,74,0.45)`,`rgba(150,170,60,0.2)`];for(let t=0;t<260;t++)mj(e,(ij()*2-1)*n,(ij()*2-1)*r,1.2+ij()*4,i[t%5]);for(let t=0;t<9e3;t++){let t=(ij()*2-1)*n,i=(ij()*2-1)*r;e.fillStyle=ij()<.5?`rgba(190,225,120,0.2)`:`rgba(30,70,50,0.2)`,e.fillRect(t,i,.05,.18+ij()*.15)}}var gj=()=>iA({breath:0,rim:.12,rough:.85});function _j(e){let t=new eA,n=[[`#1f5c3a`,`#6cc24e`],[`#a8386e`,`#ff8fb4`],[`#b4541c`,`#ffb23e`],[`#1b5f6e`,`#4fd0b4`]][e];t.tube([[0,-.1,0],[.12,.9,.05],[-.05,1.8,0],[.1,2.5,.05]],.24,.1,`#5a4438`,{to:`#7a6050`}),t.tube([[0,1.3,0],[.45,1.8,.15],[.7,2.1,.2]],.09,.04,`#6a5244`).tube([[0,1.5,0],[-.4,1.9,-.2],[-.6,2.2,-.2]],.09,.04,`#6a5244`);for(let e=0;e<15;e++){let r=1-e/14*1.7,i=Math.sqrt(Math.max(0,1-r*r)),a=e*2.4;t.add(new u7(1,2),[Math.cos(a)*i*.95,2.75+r*.72,Math.sin(a)*i*.95],[.62,.52,.62],n[0],{to:n[1],sway:.05},new Float32Array(2e3).fill(1))}return t.build()}function vj(){let e=new eA;e.cyl([0,-.1,0],.17,.12,.8,`#5a4438`);for(let t=0;t<5;t++)e.cone([0,.5+t*.55,0],1.05-t*.18,1,`#123f44`,{to:`#2f8a66`,seg:11,rot:[0,t,0]});return e.build()}function yj(){let e=new eA;return e.rock([0,.2,0],[.7,.55,.6],`#6d6478`,{to:`#aaa0b4`}).rock([.6,.1,.2],[.35,.3,.35],`#6d6478`,{to:`#aaa0b4`}).rock([-.4,.08,.5],.25,`#6d6478`,{to:`#aaa0b4`}).ball([0,.62,0],[.4,.12,.35],`#6da050`,{seg:9}),e.build()}function bj(){let e=new eA;return e.rock([0,.05,0],[.26,.16,.26],`#7a7084`).tube([[0,0,0],[.02,1.1,0],[.12,1.6,0],[.4,1.7,0],[.5,1.55,0]],.06,.035,`#4e3c40`).ball([.5,1.3,0],[.17,.2,.17],`#ffb84a`,{to:`#ffe9a8`,glow:1.5,seg:10}).cone([.5,1.44,0],.17,.12,`#4e3c40`,{seg:8}),e.build()}function xj(){let e=new eA;for(let t=0;t<4;t++){let n=t*1.9,r=t?.3:0,i=.5-t*.08;e.cyl([Math.cos(n)*r,0,Math.sin(n)*r],.05,.04,i,`#e8e0f0`,{seg:6}),e.lathe([Math.cos(n)*r,i-.03,Math.sin(n)*r],[[0,0],[.2,-.03],[.16,.1],[0,.16]],`#1fa8a8`,{to:`#5af0d8`,glow:.55,seg:10})}return e.build()}function Sj(e){let t=new eA;t.cyl([0,0,0],.012,.012,.24,`#4f8a43`,{seg:4});for(let n=0;n<5;n++){let r=n/5*oj;t.ball([Math.cos(r)*.055,.25,Math.sin(r)*.055],[.045,.02,.045],e,{seg:5,glow:.15})}return t.ball([0,.26,0],.028,`#ffe27a`,{seg:5,glow:.5}),t.build()}function Cj(e,t,n,r=!0,i=gj()){if(!n.length)return;let a=t.clone(),o=n.length,s=new Float32Array(o*4);n.forEach((e,t)=>{s[t*4]=t*.618%1}),a.setAttribute(`iAnim`,new yx(s,4)),a.setAttribute(`iGlow`,new yx(new Float32Array(o*3),3));let c=new e5(a,i.mat,o),l=new a6;n.forEach(([e,t,n,r],i)=>{l.position.set(e,0,t),l.rotation.y=n,l.scale.setScalar(r),l.updateMatrix(),c.setMatrixAt(i,l.matrix)}),c.customDepthMaterial=i.depth,c.castShadow=r,c.receiveShadow=!0,c.frustumCulled=!1,e.add(c)}function wj(e,t){let n=[],r=[],i=[];for(let e=0;e<5;e++){let t=e*1.26,a=Math.cos(t)*.1,o=Math.sin(t)*.1,s=.045,c=.32+e%3*.1,l=n.length/3;n.push(a-Math.sin(t)*s,0,o+Math.cos(t)*s,a+Math.sin(t)*s,0,o-Math.cos(t)*s,a*2.4,c,o*2.4),r.push(0,0,1),i.push(l,l+1,l+2)}let a=new p8;a.setAttribute(`position`,new Eb(n,3)),a.setAttribute(`aK`,new Eb(r,1)),a.setAttribute(`normal`,new Eb(n.map((e,t)=>+(t%3==1)),3)),a.setIndex(i);let o=new T7({side:2,roughness:.9});o.onBeforeCompile=e=>{e.uniforms.uTime=tA,e.vertexShader=`attribute float aK; varying float vK; varying float vT; uniform float uTime;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
    vK = aK; vec3 ip = instanceMatrix[3].xyz; vT = fract(sin(dot(ip.xz, vec2(12.9,78.2)))*43758.5); transformed.x += aK*(0.09*sin(uTime*1.7+ip.x*0.5+ip.z*0.35)+0.04*sin(uTime*4.1+ip.x*2.0)); `),e.fragmentShader=`varying float vK; varying float vT;
`+e.fragmentShader.replace(`#include <color_fragment>`,`diffuseColor.rgb = mix(vec3(0.09,0.27,0.05), mix(vec3(0.30,0.68,0.13), vec3(0.58,0.80,0.18), vT*vT), vK);`)};let s=new e5(a,o,t.length),c=new a6;t.forEach(([e,t,n,r],i)=>{c.position.set(e,-.01,t),c.rotation.y=n,c.scale.setScalar(r),c.updateMatrix(),s.setMatrixAt(i,c.matrix)}),s.receiveShadow=!0,s.frustumCulled=!1,s.name=`grass`,e.add(s)}var Tj=(e,t=1)=>new p6(e).multiplyScalar(t),Ej=ic.map(e=>Tj(e,1.35)),eM=S.map(e=>Tj(e)),tM=i.map(e=>Tj(e)),nM=Tj(`#ffffff`),rM=Tj(`#ffcf5c`,1.4),iM=Tj(`#ff5a5a`),aM=Tj(`#7dffa8`),oM=class{r;scene=new g6;cam=new sS(36,1,1,900);fx;target=new X(0,0,60);yaw=0;pitch=.95;dist=46;ct=new X(0,0,60);cy=0;cp=.95;cd=60;shake=0;accent=eM[0];me=0;map=0;seats=1;selected=0;placing=null;hover=null;comp;bloom;sun;crowds=new Map;foes;keepers;world=null;cores=[];kick=new Map;face=new Map;flash=new Map;wface=new Map;missiles=[];ray=new iC;plane=new _8(new X(0,1,0),0);thumb=null;thumbs=new Map;motes=[];quality=2;mx;constructor(e){this.r=new ik({canvas:e,antialias:!1,powerPreference:`high-performance`}),this.r.shadowMap.enabled=!0,this.r.shadowMap.type=1,this.r.toneMapping=7,this.r.toneMappingExposure=.98,this.mx=Array.from({length:6},(e,t)=>({s:Math.sin(cj(t)),c:Math.cos(cj(t))}));let t=new gx(new p7(400,48,32),new C7({side:1,depthWrite:!1,fog:!1,uniforms:{uTime:tA},vertexShader:`varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,fragmentShader:`varying vec3 vP; uniform float uTime;
      float h(vec3 p){ return fract(sin(dot(p, vec3(127.1,311.7,74.7)))*43758.5453); }
      void main(){ vec3 p = normalize(vP); float y = p.y;
        vec3 c = mix(vec3(0.98,0.50,0.30), vec3(0.60,0.26,0.44), smoothstep(-0.05,0.16,y));
        c = mix(c, vec3(0.17,0.13,0.36), smoothstep(0.1,0.42,y)); c = mix(c, vec3(0.035,0.045,0.15), smoothstep(0.35,0.95,y));
        vec3 sun = normalize(vec3(-0.75,0.10,-0.6)); float d = max(dot(p,sun),0.0); c += vec3(1.0,0.62,0.28)*(pow(d,6.0)*0.35+pow(d,90.0)*0.8+smoothstep(0.9988,0.9993,d)*3.0);
        float a = 0.0; for(int i=0;i<3;i++){ float f=float(i); a += smoothstep(0.13,0.0,abs(y-0.42-f*0.1-0.06*sin(p.x*5.0+f*2.0+uTime*0.07)-0.04*sin(p.z*9.0-uTime*0.05)))*(0.5+0.5*sin(p.x*22.0+p.z*17.0+uTime*0.3+f)); }
        c += a*vec3(0.05,0.30,0.25)*0.7;
        vec3 g = floor(p*170.0); float s = h(g); c += step(0.9972,s)*smoothstep(0.18,0.5,y)*(0.5+0.5*sin(uTime*2.0+s*900.0))*vec3(0.9,0.95,1.2)*1.3;
        gl_FragColor = vec4(c,1.0); }`})),n=new dw(this.r),r=new g6;r.add(t),this.scene.environment=n.fromScene(r,.03,1,500).texture,this.scene.environmentIntensity=.34,this.scene.add(t,function(){let e=new f7(800,800,1,1);e.rotateX(-Math.PI/2);let t=new gx(e,new C7({uniforms:{uTime:tA},transparent:!0,depthWrite:!1,vertexShader:`varying vec3 vW; void main(){ vec4 w = modelMatrix*vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }`,fragmentShader:`varying vec3 vW; uniform float uTime;
      float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
      float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
      float fbm(vec2 p){ float a=0.5,s=0.0; for(int i=0;i<5;i++){ s+=a*n(p); p=p*2.03+vec2(3.1,1.7); a*=0.5; } return s; }
      void main(){ vec2 p = vW.xz*0.022; float t=uTime*0.012; float w = fbm(p+t); float f = fbm(p*1.6+vec2(w*1.6)-t*1.5);
        float e = fbm(p*1.6+vec2(w*1.6)-t*1.5+vec2(-0.05,-0.04)); float l = clamp((f-e)*7.0+0.45,0.0,1.0);
        vec3 c = mix(vec3(0.13,0.11,0.32), vec3(0.46,0.25,0.50), smoothstep(0.25,0.7,f)); c = mix(c, vec3(1.0,0.62,0.46), l*smoothstep(0.35,0.8,f)*0.85);
        c += vec3(0.05,0.32,0.36)*smoothstep(0.42,0.2,f)*0.6; float d = length(vW.xz); c = mix(c, vec3(0.92,0.46,0.34), smoothstep(130.0,380.0,d)*0.8);
        gl_FragColor = vec4(c, 1.0 - smoothstep(330.0,398.0,d)); }`}));return t.position.y=-17,t.renderOrder=-1,t}()),this.scene.fog=new h6(`#8a4a68`,130,380),this.scene.add(new S9(`#8f9cff`,`#4a3040`,.95)),this.sun=new fS(`#ffbe82`,3.3),this.sun.castShadow=!0;let i=this.sun.shadow;i.mapSize.set(2048,2048),i.camera.near=10,i.camera.far=160,i.bias=-6e-4,i.normalBias=.04,i.radius=3,this.scene.add(this.sun,this.sun.target),this.fx=new nj(this.scene),this.foes=h.map((e,t)=>new aA(function(e){let t=new eA;return TA[e](t,0),t.build()}(t),iA({foe:!0,flap:15,rough:.45,hover:t===3?.45:0,breath:.04}),t===6?24:260,this.scene)),this.keepers=new aA(function(){let e=new eA;return e.lathe([0,.05,0],[[.42,0],[.32,.35],[.22,.75],[.12,.95]],`#3a3552`,{to:`#5c5480`}).lathe([0,.72,0],[[.27,0],[.24,.05],[.17,.16]],`#fff`,{glow:.5}),e.ball([0,1.1,.02],[.25,.26,.24],`#4a4368`,{to:`#6a6296`}).ball([0,1.07,.12],[.18,.18,.15],`#ffdcb8`).ball([.07,1.1,.262],[.022,.035,.01],`#241a2c`,{seg:6}).ball([-.07,1.1,.262],[.022,.035,.01],`#241a2c`,{seg:6}).cone([0,1.24,-.06],.17,.42,`#4a4368`,{to:`#6a6296`,rot:[-.7,0,0]}),e.tube([[.2,.78,.05],[.42,.85,.22],[.5,1,.3]],.06,.045,`#5c5480`).tube([[.5,.25,.3],[.5,1.25,.3],[.5,1.42,.42],[.5,1.36,.55]],.025,.02,`#8a6a48`).cyl([.5,1.05,.55],.09,.09,.22,`#fff`,{glow:2.2,seg:6}).cone([.5,1.27,.55],.12,.1,`#8a6a48`,{seg:6}).cyl([.5,1.02,.55],.11,.11,.04,`#8a6a48`,{seg:6}),e.build()}(),iA({foe:!0}),6,this.scene);for(let e=0;e<90;e++)this.motes.push({x:0,y:-99,z:0,p:Math.random()*9});this.setQuality(+(localStorage.getItem(`gk-quality`)??2)),addEventListener(`resize`,()=>this.resize()),visualViewport?.addEventListener(`resize`,()=>this.resize())}setQuality(e){this.quality=e,localStorage.setItem(`gk-quality`,String(e)),this.r.setPixelRatio(Math.min(devicePixelRatio,[1,1.35,1.75][e])),this.r.shadowMap.enabled=e>0,this.fx.quality=[.45,.8,1][e],this.sun.castShadow=e>0;let t=[512,1536,3072][e];this.sun.shadow.mapSize.set(t,t),this.sun.shadow.map?.dispose(),this.sun.shadow.map=null,this.comp?.dispose(),this.comp=new pk(this.r,new e3(4,4,{type:E0,samples:e?4:0})),this.comp.addPass(new mk(this.scene,this.cam)),this.bloom=new gk(new Y(4,4),.36,.6,.95),this.bloom.enabled=e>0,this.comp.addPass(this.bloom),this.comp.addPass(new vk),this.scene.traverse(t=>{t.name===`grass`&&(t.userData.full??=t.count,t.count=Math.round(t.userData.full*[.35,.7,1][e]))}),this.resize()}resize(){let e=innerWidth,t=innerHeight;this.r.setSize(e,t,!1),this.comp.setPixelRatio(this.r.getPixelRatio()),this.comp.setSize(e,t),this.cam.aspect=e/t,this.cam.fov=e<t?52:36,this.cam.updateProjectionMatrix()}toWorld(e,t,n,r=0,i=new X){let{s:a,c:o}=this.mx[e];return i.set(a*60-t*o-n*a,r,o*60+t*a-n*o)}toLocal(e,t){let{s:n,c:r}=this.mx[e],i=t.x-n*60,a=t.z-r*60;return[-i*r+a*n,-i*n-a*r]}build(e,t,n){this.seats=e,this.map=t,this.me=n,this.accent=eM[n],this.world&&this.scene.remove(this.world);let r=this.world=new o6;this.cores=[],this.fx.clear(),this.missiles=[],r.add(function(){aj(99);let[e,t]=pj(29,29,(e,t)=>{hj(e,t,29,29),mj(e,0,0,10,`rgba(255,200,90,0.35)`);for(let t=0;t<60;t++)mj(e,(ij()*2-1)*29,(ij()*2-1)*29,2+ij()*3,`rgba(40,130,96,0.35)`)}),n=dj(uj,e,[29,29],20,t),r=(e,t,n,r,i)=>Array.from({length:e},()=>{let e=ij()*oj;for(let t=0;t<9&&Math.abs(((e-Math.PI/2)/(oj/6)+60.5)%1-.5)<.13;t++)e=ij()*oj;let a=uj(e)*(t+ij()*(n-t));return[Math.cos(e)*a,Math.sin(e)*a,ij()*oj,r+ij()*(i-r)]});for(let e=0;e<4;e++)Cj(n,_j(e),r(7,.86,.95,.9,1.5));Cj(n,vj(),r(12,.86,.95,.8,1.4)),Cj(n,yj(),r(16,.5,.94,.4,.9)),Cj(n,xj(),r(34,.26,.93,.6,1.3),!1),Cj(n,bj(),r(8,.55,.8,.8,.9));let i=(e,t,n)=>r(e,0,0,t,n).map(e=>{let t=ij()*oj,n=3+Math.sqrt(ij())*(uj(t)*.97-3);return[Math.cos(t)*n,Math.sin(t)*n,e[2],e[3]]});wj(n,i(7500,.7,1.5));for(let e of[`#ff9ac0`,`#fff0b0`,`#a0f0ff`,`#c8a0ff`])Cj(n,Sj(e),i(130,.9,1.5),!1);let a=new eA;a.tube([[0,-.3,0],[.4,2,.2],[-.3,4.2,0],[.2,6.2,.1],[0,7.6,0]],1.5,.5,`#4d3a40`,{to:`#8a6a64`,seg:14});for(let e=0;e<8;e++){let t=e/8*oj;a.tube([[Math.cos(t)*.8,1,Math.sin(t)*.8],[Math.cos(t)*2,.35,Math.sin(t)*2],[Math.cos(t+.2)*3.4,-.1,Math.sin(t+.2)*3.4]],.5,.12,`#4d3a40`)}for(let e=0;e<9;e++){let t=e/9*oj,n=4.6+e%3*.9;a.tube([[0,n,0],[Math.cos(t)*2,n+1.1,Math.sin(t)*2],[Math.cos(t)*4.4,n+1,Math.sin(t)*4.4]],.36,.08,`#5d464a`)}for(let[e,t,n,r]of[[6.4,4.3,46,.95],[8,3.4,34,.9],[9.5,2,20,.8]])for(let i=0;i<n;i++){let o=i*2.4,s=Math.sqrt((i+.5)/n),c=t*s,l=e+(1-s*s)*1.3+(ij()-.5)*.35,u=r*(.7+ij()*.5);a.add(new u7(1,1),[Math.cos(o)*c,l,Math.sin(o)*c],[u*1.15,u*.62,u*1.15],[`#0f5a56`,`#14685a`,`#1c5f6a`][i%3],{to:[`#3fd09a`,`#6ade8a`,`#36c0b4`,`#ffc45a`][ij()*4|0],sway:.09,rot:[ij(),ij()*6,ij()],flat:!0},new Float32Array(2e3).fill(1))}for(let e=0;e<14;e++){let t=e/14*oj+.2,n=4.3+e%2*.75,r=4.9-e%3*.75,i=Math.cos(t)*n,o=Math.sin(t)*n;a.cyl([i,r,o],.02,.02,6.7-r,`#4d3a40`,{seg:4}),a.ball([i,r,o],[.27,.36,.27],[`#ffb03a`,`#4af0d0`,`#ff80c0`][e%3],{to:`#fff0b0`,glow:1.5,seg:10}),a.cone([i,r+.28,o],.24,.16,`#5d464a`,{seg:8})}Cj(n,a.build(),[[0,0,0,1]]);let o=new lS(`#ffb868`,160,20,1.6);return o.position.y=4,n.add(o),n}());let i=function(e){aj(4242+e*77);let t=y[e],[n,r]=pj(22,18,(e,n)=>{hj(e,n,22,18),function(e,t,n,r){let i=(e,t,r)=>{e.lineJoin=`round`,e.lineCap=`round`,e.lineWidth=t,e.strokeStyle=r,e.beginPath(),n.forEach(([t,n],r)=>r?e.lineTo(t,n):e.moveTo(t,n)),e.stroke()};for(let t=5;t>=0;t--)i(e,1.87+t*.13,`rgba(70,58,60,0.18)`);i(e,r,`#5e4a48`),i(t,r,`#2a2a2a`);let a=(e,t)=>{let r=1e9;for(let i=1;i<n.length;i++){let[a,o]=n[i-1],[s,c]=n[i],l=(s-a)**2+(c-o)**2,u=Math.max(0,Math.min(1,((e-a)*(s-a)+(t-o)*(c-o))/l));r=Math.min(r,Math.hypot(e-a-(s-a)*u,t-o-(c-o)*u))}return r},o=[`#c9a582`,`#b08c70`,`#dcbb94`,`#a08078`,`#bf9a88`],s=Math.min(...n.map(e=>e[0]))-2,c=Math.max(...n.map(e=>e[0]))+2,l=Math.min(...n.map(e=>e[1]))-2,u=Math.max(...n.map(e=>e[1]))+2;for(let n=l,i=0;n<u;n+=.46,i++)for(let l=s+i%2*.27;l<c;l+=.54){let i=l+(ij()-.5)*.12,s=n+(ij()-.5)*.1;if(!(a(i,s)>r/2-.2+ij()*.12)){for(let[n,r]of[[e,o[ij()*5|0]],[t,`#d0d0d0`]])n.fillStyle=r,n.beginPath(),n.ellipse(i,s,.23+ij()*.03,.19+ij()*.03,ij(),0,oj),n.fill();e.fillStyle=`rgba(255,240,215,0.28)`,e.beginPath(),e.ellipse(i-.04,s-.05,.13,.09,0,0,oj),e.fill()}}}(e,n,t.way,1.75)}),i=dj(lj,n,[22,18],15,r),a=(e,n,r=0)=>{for(let i of[-r,r])for(let a of[-r,r]){let r=Math.round((e+i)/2),o=Math.round((n+a)/2);if(Math.abs(r)<=7&&Math.abs(o)<=5&&t.blocked.has(v(r,o)))return!0}return!1},o=(e,t,n=0)=>Math.abs(e)<15+n&&Math.abs(t)<11+n,s=[t.way[0],t.way[t.way.length-1]],c=(e,t,n)=>s.every(r=>Math.hypot(e-r[0],t-r[1])>n)&&!(Math.abs(e)<2.6&&t>9),l=(e,t,n,r,i,a=2.6)=>{let s=[];for(let l=0;l<900&&s.length<e;l++){let e=ij()*oj,l=lj(e)*(t+ij()*(n-t)),u=Math.cos(e)*l,d=Math.sin(e)*l;!o(u,d,.5)&&c(u,d,a)&&s.push([u,d,ij()*oj,r+ij()*(i-r)])}return s},u=(e,t,n)=>l(e*3,.88,.95,t,n,3).filter(e=>e[1]>-8).slice(0,e);for(let e=0;e<4;e++)Cj(i,_j(e),u(3,.75,1.15));Cj(i,vj(),u(6,.6,1)),Cj(i,yj(),l(12,.84,.96,.35,.8)),Cj(i,xj(),l(12,.8,.94,.5,1),!1);let d=[];for(let e=1;e<t.way.length-1;e++){let[n,r]=t.way[e],[i,a]=t.way[e-1],[o,s]=t.way[e+1],c=Math.sign(n-i)-Math.sign(o-n),l=Math.sign(r-a)-Math.sign(s-r);d.push([n+c*1.12,r+l*1.12,Math.atan2(l,-c),.62])}Cj(i,bj(),d);let f=(e,t,n,r=.15)=>{let i=[];for(;i.length<e;){let e=ij()*oj,s=lj(e)*Math.sqrt(ij())*.97,c=Math.cos(e)*s,l=Math.sin(e)*s;a(c,l,r)||i.push([c,l,ij()*oj,(t+ij()*(n-t))*(o(c,l)?.62:1.15)])}return i};wj(i,f(5200,.7,1.3));for(let e of[`#ff9ac0`,`#fff0b0`,`#a0b8ff`])Cj(i,Sj(e),f(90,.8,1.3,.25),!1);return i}(t),a=y[t].way,o=function(){let e=new o6,t=new eA;t.both(e=>{for(let n=0;n<5;n++)t.rock([e*(1.25-n*n*.045),.3+n*.6,0],[.38-n*.03,.42,.36],`#2c2640`,{to:`#5d5078`,rot:[n,n*2,0]});t.gem([e*1.5,0,.3],.16,.9,`#a060ff`,{glow:.9,rot:[.2,0,-e*.35]})}),t.rock([0,3.15,0],[.75,.35,.38],`#2c2640`,{to:`#5d5078`}),Cj(e,t.build(),[[0,0,0,1]]);let n=new gx(new p5(1.35,40),new C7({transparent:!0,side:2,depthWrite:!1,uniforms:{uTime:tA},vertexShader:`varying vec2 u; void main(){ u = uv*2.0-1.0; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,fragmentShader:`varying vec2 u; uniform float uTime; void main(){ float r=length(u), a=atan(u.y,u.x); float s = sin(a*3.0+r*9.0-uTime*3.0)*0.5+0.5, q = sin(a*5.0-r*14.0-uTime*2.0)*0.5+0.5; vec3 c = mix(vec3(0.03,0.0,0.09), vec3(0.62,0.25,1.6), s*q*smoothstep(0.0,0.7,r)); c += vec3(1.2,0.7,2.0)*smoothstep(0.75,0.98,r)*0.7; gl_FragColor = vec4(c, smoothstep(1.0,0.9,r)); }`}));return n.scale.y=1.15,n.position.y=1.55,e.add(n),e}(),s=function(){let e=new o6,t=new eA;t.lathe([0,0,0],[[1.15,0],[1.1,.22],[.85,.28],[.8,.5],[.55,.56],[0,.56]],`#8a7f98`,{to:`#d8cede`,seg:8,flat:!0});for(let e=0;e<6;e++){let n=e/6*oj;t.tube([[Math.cos(n)*.62,.5,Math.sin(n)*.62],[Math.cos(n)*.98,1.3,Math.sin(n)*.98],[Math.cos(n)*.5,2.15,Math.sin(n)*.5],[0,2.5,0]],.07,.05,`#c98f3a`,{to:`#ffd98a`})}t.cone([0,2.4,0],.55,.5,`#c98f3a`,{to:`#ffd98a`,seg:8}).ball([0,2.98,0],.11,`#ffd98a`,{glow:1}),Cj(e,t.build(),[[0,0,0,1]]);let n=new gx(new u7(.52,3),new T8({color:new p6(3.2,2,.8)}));n.position.y=1.35,n.name=`core`,e.add(n);let r=new lS(`#ffb45a`,45,16,1.7);return r.position.y=2,e.add(r),e}(),c=function(e){let t=new o6,n=new eA,r=e=>-Math.sin(e*Math.PI)*1.1-.12;for(let t=0;t<=38;t++){let i=t/38;n.add(new f5(1,1,1),[Math.sin(t*5)*.05,r(i),i*e],[2.1+Math.sin(t*3)*.1,.12,.42],t%3?`#8a6a50`:`#7a5c46`,{rot:[-Math.cos(i*Math.PI)*.16,0,0]})}return n.both(t=>{for(let i=0;i<=6;i++){let a=i/6;n.cyl([t*1.02,r(a)-.1,a*e],.07,.06,1.05,`#5a4438`,{seg:6}),i%2&&n.ball([t*1.02,r(a)+1.08,a*e],.13,`#ffb84a`,{to:`#ffe9a8`,glow:1.7,seg:8})}n.tube(Array.from({length:9},(n,i)=>[t*1.02,r(i/8)+.85,i/8*e]),.035,.035,`#c9a878`,{seg:5})}),Cj(t,n.build(),[[0,0,0,1]]),t}(20);for(let t=0;t<e;t++){let e=new o6;e.position.set(this.mx[t].s*60,0,this.mx[t].c*60),e.rotation.y=cj(t)+Math.PI,e.add(t?i.clone():i);let n=t?o.clone():o,[l,u]=a[0],[d,f]=a[1];n.position.set(l-Math.sign(d-l)*1.1,0,u-Math.sign(f-u)*1.1),n.rotation.y=Math.atan2(d-l,f-u),e.add(n);let p=t?s.clone():s,[m,h]=a[a.length-1];p.position.set(m,0,h+1.9),e.add(p),this.cores.push(p.getObjectByName(`core`));let g=t?c.clone():c;g.position.set(0,0,14.6),e.add(g),r.add(e)}this.scene.add(r),this.setQuality(this.quality),this.goHome(n,!0)}goHome(e,t=!1){let n=innerWidth<innerHeight,r=cj(e)+(n?Math.PI/2:0);this.toWorld(e,n?-2.5:0,n?0:-1,0,this.target),this.yaw=r+2*Math.PI*Math.round((this.yaw-r)/(2*Math.PI)),this.pitch=n?1.08:.98,this.dist=n?Math.min(74,26/Math.max(.3,innerWidth/innerHeight)+6):innerHeight<500?47:43,t&&(this.ct.copy(this.target),this.cy=this.yaw,this.cd=this.dist+40,this.cp=.6)}goWilds(){this.target.set(0,0,4),this.target.applyAxisAngle(new X(0,1,0),this.yaw),this.pitch=.95,this.dist=innerWidth<innerHeight?62:48}pan(e,t){let n=Math.sin(this.cy),r=Math.cos(this.cy);this.target.x+=e*r+t*n,this.target.z+=-e*n+t*r;let i=Math.hypot(this.target.x,this.target.z);i>82&&this.target.multiplyScalar(82/i)}zoom(e){this.dist=Math.min(95,Math.max(12,this.dist*e))}ground(e,t){this.ray.setFromCamera(new Y(e/innerWidth*2-1,1-t/innerHeight*2),this.cam);let n=new X;return this.ray.ray.intersectPlane(this.plane,n)?n:null}groundDrag(e,t,n,r){let i=this.ground(e,t),a=this.ground(n,r);if(i&&a){let e=i.sub(a);e.length()<30&&(this.target.add(e),this.ct.add(e))}}pick(e,t,n){let r=this.ground(e,t);if(!r)return null;let i=(n,r,i,a)=>{let o=new X(n,r,i).project(this.cam),s=(o.x+1)/2*innerWidth,c=(1-o.y)/2*innerHeight,l=a/this.cam.position.distanceTo(new X(n,r,i))*innerHeight/(2*Math.tan(this.cam.fov*Math.PI/360)),u=Math.hypot(s-e,c-t);return u<l?u/l:9};if(r.length()<28){let e={kind:`ground`,x:r.x,z:r.z},t=1;for(let r of n.wild){let n=i(r.x,.8,r.z,1.35);n<t&&(t=n,e={kind:`wild`,id:r.id})}return n.star&&i(n.star.x,.5,n.star.z,1.1)<t&&(e={kind:`star`}),e}for(let e=0;e<this.seats;e++){let[t,a]=this.toLocal(e,r);if(Math.abs(t)>20||Math.abs(a)>16)continue;if(!this.placing){let t=0,r=1;for(let a of n.p[e].tw){let[n,o]=F(a.c),s=this.toWorld(e,n,o),c=i(s.x,.8,s.z,1.25);c<r&&(r=c,t=a.id)}if(t)return{kind:`tower`,seat:e,id:t}}let o=Math.round(t/2),s=Math.round(a/2);return Math.abs(o)<=7&&Math.abs(s)<=5?{kind:`cell`,seat:e,c:v(o,s)}:null}return null}events(e,t){for(let n of e){let e=n.p,r=Ej[+n.el||0];if(n.e===`fire`)this.fire(n,t,e,r);else if(n.e===`boom`){let t=this.toWorld(e,+n.x,+n.z,.12);this.fx.ring(t.x,t.y,t.z,.3,+n.r,.45,r),this.fx.burst(t.x,.4,t.z,9,4,.42,.5,r,.9)}else if(n.e===`kill`){let t=this.toWorld(e,+n.x,+n.z,.6),i=+n.k==6;if(this.fx.burst(t.x,t.y,t.z,i?90:9,i?9:3.6,i?.7:.34,i?1.4:.6,r,1),i&&(this.fx.ring(t.x,.15,t.z,.5,9,1,r),e===this.me&&(this.shake=.8)),e===this.me)for(let e=0;e<2;e++)this.fx.spark(t.x,t.y+.3,t.z,(Math.random()-.5)*2,3.4,(Math.random()-.5)*2,.26,.7,rM,1.2,5)}else if(n.e===`leak`){let t=y[this.map].way.at(-1),n=this.toWorld(e,t[0],t[1]+1.9,1.3);this.fx.burst(n.x,n.y,n.z,30,6,.55,.9,iM),this.fx.ring(n.x,.15,n.z,.5,5,.7,iM),e===this.me&&(this.shake=.5)}else if((n.e===`level`||n.e===`placed`)&&+n.c>=0){let[t,r]=F(+n.c),i=this.toWorld(e,t,r);if(n.e===`level`)for(let e=0;e<7;e++)this.fx.spark(i.x+(Math.random()-.5)*1.2,.2,i.z+(Math.random()-.5)*1.2,0,2.2+Math.random()*1.5,0,.22,.8,aM,.9,0);else this.fx.ring(i.x,.1,i.z,.2,1.9,.5,nM),this.fx.burst(i.x,.2,i.z,10,2.5,.3,.5,rM,.7)}else if(n.e===`ascend`&&+n.c>=0){let[t,r]=F(+n.c),i=this.toWorld(e,t,r),a=Ej[f[+n.sp].el];this.fx.beam(i.clone().setY(0),i.clone().setY(16),2.6,1.1,a),this.fx.ring(i.x,.12,i.z,.4,5,.9,a),this.fx.ring(i.x,.14,i.z,.2,3,1.2,nM),this.fx.burst(i.x,.8,i.z,60,6,.5,1.2,a,1.1,2)}else n.e===`bonded`?(this.fx.beam(new X(+n.x,0,+n.z),new X(+n.x,12,+n.z),1.8,.9,rM),this.fx.burst(+n.x,.8,+n.z,50,5,.45,1.1,tM[f[+n.sp].rar],1.2,1.5),this.fx.ring(+n.x,.12,+n.z,.3,4,.8,rM)):n.e===`fled`?this.fx.burst(+n.x,.5,+n.z,18,4,.5,.6,Tj(`#b8b0d0`),.5):n.e===`starfound`&&(this.fx.beam(new X(+n.x,0,+n.z),new X(+n.x,20,+n.z),1.4,1.2,Tj(`#a8e8ff`,1.4)),this.fx.burst(+n.x,.8,+n.z,60,7,.4,1.3,Tj(`#c8f0ff`,1.3),1.2,3))}}enemyPos(e,t,n,r,i){let a=n.p[e].en.find(e=>e.id===t);return a&&([r,i]=b(this.map,a.d)),this.toWorld(e,r,i,.7)}fire(e,t,n,r){let i=+e.id,[a,o]=F(+e.c),s=+e.st,c=this.toWorld(n,a,o,1+s*.35),l=this.toWorld(n,+e.x,+e.z,.7);this.face.set(i,Math.atan2(l.x-c.x,l.z-c.z)),e.k!==`beam`&&this.kick.set(i,1),this.flash.set(+e.tg,1),c.x+=(l.x-c.x)*.06,c.z+=(l.z-c.z)*.06;let u=1+s*.35+(+e.crit?.7:0);if(e.k===`bolt`||e.k===`lob`)this.missiles.push({a:c,b:l,seat:n,tg:+e.tg,t:0,life:e.dl/20,arc:e.k===`lob`?3.2:.25,c:r,s:(e.k===`lob`?.85:.55)*u});else if(e.k===`chain`){let t=c;for(let i of String(e.path).split(`;`)){let[e,a]=i.split(`,`).map(Number),o=this.toWorld(n,e,a,.7);this.fx.bolt(t,o,.3*u,.22,r),this.fx.burst(o.x,o.y,o.z,3,2.5,.35,.3,r),t=o}}else if(e.k===`nova`)this.fx.ring(c.x,.12,c.z,.4,+e.r,.55,r),this.fx.ring(c.x,.16,c.z,.2,e.r*.7,.7,nM),this.fx.burst(c.x,.2,c.z,16+s*6,e.r*1.7,.4,.55,r,.8,6);else if(e.k===`lance`){this.fx.beam(c,l,.75*u,.32,r),this.fx.beam(c,l,.25*u,.4,nM);for(let e=0;e<6;e++){let e=c.clone().lerp(l,Math.random());this.fx.burst(e.x,e.y,e.z,1,2,.3,.5,r)}}else{let i=this.enemyPos(n,+e.tg,t,+e.x,+e.z);this.fx.beam(c,i,(.22+e.ramp*.035)*u,.3,r),Math.random()<.6&&this.fx.burst(i.x,i.y,i.z,2,2,.35,.35,r)}}crowd(e,t){let n=e+`:`+t,r=this.crowds.get(n);if(!r){let i=bA(e,t);this.crowds.set(n,r=new aA(i.geo,iA(i.look),160,this.scene))}return r}frame(e,t,n,r){tA.value=r;let i=(e,t,r,i)=>{let a=e.get(t)??r,o=Math.atan2(Math.sin(r-a),Math.cos(r-a));return a+=o*Math.min(1,n*i),e.set(t,a),a};for(let e of this.crowds.values())e.begin();for(let e of this.foes)e.begin();if(this.keepers.begin(),e){let a=new X,o=new X;for(let s=0;s<e.p.length;s++){let c=e.p[s];if(!this.world)break;let l=cj(s);for(let e of c.tw){let[t,o]=F(e.c);this.toWorld(s,t,o,0,a);let c=this.kick.get(e.id)??0;c>0&&(c=Math.max(0,c-n*4.5),this.kick.set(e.id,c)),this.face.has(e.id)||this.face.set(e.id,l);let u=i(this.faces,e.id,this.face.get(e.id),10),d=this.selected===e.id;this.crowd(e.sp,e.st).put(a.x,0,a.z,u,yA(e.sp,e.st)*(1+e.lv*.004),e.id*.618%1,c,0,0),this.fx.mark(a.x,.06,a.z,.98,Ej[f[e.sp].el],0,.8,d?.9:.3+e.st*.12),d&&(this.fx.mark(a.x,.09,a.z,se(e),Ej[f[e.sp].el],1,r*1.5,.9),f[e.sp].auraDmg||f[e.sp].auraSpd)&&this.fx.mark(a.x,.08,a.z,4.6+e.st,rM,1,-r,.6)}for(let e of c.en){let c=e.pd+(e.d-e.pd)*t,[l,u]=b(this.map,c),[d,f]=b(this.map,c+.7),p=(e.id*.618%1-.5)*(e.k===6?0:.85);this.toWorld(s,l,u,0,a),this.toWorld(s,d,f,0,o);let m=o.x-a.x,g=o.z-a.z,_=Math.hypot(m,g)||1;a.x+=-g/_*p,a.z+=m/_*p;let v=this.flash.get(e.id)??0;v>0&&(v=Math.max(0,v-n*7),this.flash.set(e.id,v));let y=h[e.k].size*.95;this.foes[e.k].put(a.x,0,a.z,i(this.wface,e.id,Math.atan2(m,g),9),y,e.id*.618%1,0,e.sn>0?0:1,v*.5,Ej[e.el]),(e.hp<e.mhp||e.k===6)&&this.fx.bar(a.x,y*1.55+.35,a.z,.8+y*.35,Math.max(0,e.hp/e.mhp),e.vu>0?Ej[6]:e.k===6?iM:Ej[e.el]),this.quality&&Math.random()<n*5&&(e.bu>0&&this.fx.spark(a.x,.8,a.z,0,1.6,0,.35,.5,Ej[0],.9,0),e.po>0&&this.fx.spark(a.x,.8,a.z,0,1.1,0,.32,.6,Ej[1],.7,0),e.sl>0&&this.fx.spark(a.x,.3,a.z,0,.5,0,.3,.5,Ej[4],.6,0)),e.sn>0&&this.fx.mark(a.x,y*1.4,a.z,.4,rM,1,r*9)}if(c.alive){let n=c.k,r=n.px+(n.x-n.px)*t,a=n.pz+(n.z-n.pz)*t,o=Math.hypot(n.x-n.px,n.z-n.pz)>.02,u=n.g&&e.wild.find(e=>e.id===n.g),d=u?Math.atan2(u.x-n.x,u.z-n.z):o?Math.atan2(n.x-n.px,n.z-n.pz):this.faces.get(-s-1)??l;if(this.keepers.put(r,0,a,i(this.faces,-s-1,d,12),1.15,s*.17,0,+!!o,0,eM[s]),this.fx.mark(r,.07,a,.85,eM[s],0,.7,.9),u&&n.ch>0){this.fx.mark(u.x,.1,u.z,1.6,eM[s],3,n.ch/40,1.3);let e=new X(r,1.3,a),t=new X(u.x,.8,u.z);if(Math.random()<.7){let n=Math.random();this.fx.spark(e.x+(t.x-e.x)*n,1.2+Math.sin(n*3.1)*.6,e.z+(t.z-e.z)*n,0,.4,0,.32,.6,rM,1.1,0)}}}}for(let n of e.wild){let r=n.px+(n.x-n.px)*t,a=n.pz+(n.z-n.pz)*t,o=Math.hypot(n.x-n.px,n.z-n.pz)>.005,s=f[n.sp].rar,c=n.by?e.p[n.by-1].k:null,l=i(this.faces,n.id,c?Math.atan2(c.x-n.x,c.z-n.z):o?Math.atan2(n.x-n.px,n.z-n.pz):this.faces.get(n.id)??n.id,7);this.crowd(n.sp,0).put(r,0,a,l,yA(n.sp,0)*1.12,n.id*.618%1,0,+!!o,0);let u=this.hover?.kind===`wild`&&this.hover.id===n.id;this.fx.mark(r,.07,a,s===3?1.5:1,tM[s],0,.6,u?1.4:.5+s*.12),s===3&&Math.random()<.3&&this.fx.spark(r+(Math.random()-.5)*2,.2,a+(Math.random()-.5)*2,0,1.8,0,.3,1.2,rM,1,0)}if(e.star&&Math.random()<n*3.2&&this.fx.spark(e.star.x+(Math.random()-.5)*.6,.25,e.star.z+(Math.random()-.5)*.6,0,.9,0,.3,.9,Tj(`#c8f0ff`,1.2),.9,0),this.placing){let t=e.p[this.me];for(let n=0;n<165;n++)if(pe(e,t,n)){let[e,t]=F(n);this.toWorld(this.me,e,t,0,a),this.square(a,nM,.16)}let n=this.hover;if(n?.kind===`cell`&&n.seat===this.me){let i=pe(e,t,n.c),[o,s]=F(n.c);this.toWorld(this.me,o,s,0,a),this.square(a,i?aM:iM,1),this.fx.mark(a.x,.09,a.z,se(this.placing),i?aM:iM,1,r*1.5,.8),this.crowd(this.placing.sp,this.placing.st).put(a.x,.15,a.z,cj(this.me),yA(this.placing.sp,this.placing.st),0,0,0,.12)}}}for(let e of this.crowds.values())e.end();for(let e of this.foes)e.end();this.keepers.end();let a=0;for(let t of this.missiles){t.t+=n;let r=Math.min(1,t.t/t.life);if(e&&e.p[t.seat]){let n=e.p[t.seat].en.find(e=>e.id===t.tg);if(n){let[e,r]=b(this.map,n.d);this.toWorld(t.seat,e,r,.7,t.b)}}let i=t.a.x+(t.b.x-t.a.x)*r,o=t.a.z+(t.b.z-t.a.z)*r,s=t.a.y+(t.b.y-t.a.y)*r+Math.sin(r*Math.PI)*t.arc;this.fx.spark(i,s,o,0,0,0,t.s*1.5,n*1.6,t.c,1.5,0,0,t.s*1.4),this.fx.spark(i,s,o,(Math.random()-.5)*.7,(Math.random()-.5)*.7,(Math.random()-.5)*.7,t.s*.75,.28,t.c,.7,0),r<1?this.missiles[a++]=t:t.arc<1&&this.fx.burst(i,s,o,4,2.6,.3*t.s*1.6,.32,t.c)}this.missiles.length=a;for(let e of this.motes)(e.y<0||e.y>7||Math.hypot(e.x-this.ct.x,e.z-this.ct.z)>34)&&(e.x=this.ct.x+(Math.random()-.5)*52,e.z=this.ct.z+(Math.random()-.5)*52,e.y=Math.random()*5),e.x+=Math.sin(r*.5+e.p)*n*.7,e.z+=Math.cos(r*.4+e.p*2)*n*.7,e.y+=Math.sin(r*.9+e.p*3)*n*.4+n*.12,this.quality&&this.fx.spark(e.x,e.y,e.z,0,0,0,.2,n*1.5,e.p%2<1?rM:aM,.5+.5*Math.sin(r*2+e.p*5),0,0,.2);for(let[t,n]of this.cores.entries()){let i=e?e.cfg.mode?e.p[t]?.lives/30:e.lives/(30+(e.p.length-1)*10):1;n.scale.setScalar((.55+.45*Math.max(0,i))*(1+.06*Math.sin(r*2.4)))}this.fx.update(n),this.camera(n),this.comp.render(n)}faces=new Map;square(e,t,n){this.fx.mark(e.x,.05,e.z,1,t,sM(this.me)?2:0,.75,n)}camera(e){let t=1-Math.exp(-e*7);this.ct.lerp(this.target,t),this.cy+=(this.yaw-this.cy)*t,this.cp+=(this.pitch-this.cp)*t,this.cd+=(this.dist-this.cd)*t,this.shake=Math.max(0,this.shake-e*1.4);let n=this.shake*this.shake*.9;this.cam.position.set(this.ct.x+Math.sin(this.cy)*Math.cos(this.cp)*this.cd+(Math.random()-.5)*n,Math.sin(this.cp)*this.cd,this.ct.z+Math.cos(this.cy)*Math.cos(this.cp)*this.cd+(Math.random()-.5)*n),this.cam.lookAt(this.ct.x,.5,this.ct.z);let r=Math.min(62,16+this.cd*.62),i=this.sun.shadow.camera;Math.abs(i.right-r)>1.5&&(i.left=-r,i.right=r,i.top=r,i.bottom=-r,i.updateProjectionMatrix()),this.sun.target.position.set(Math.round(this.ct.x),0,Math.round(this.ct.z)),this.sun.position.copy(this.sun.target.position).add(new X(-42,52,-30).applyAxisAngle(new X(0,1,0),this.cy))}orbit(e){this.yaw=e*.05,this.target.set(0,0,0),this.pitch=.42,this.dist=74}portrait(e,t){let n=e+`:`+t,r=this.thumbs.get(n);if(r)return r;if(!this.thumb){let e=new ik({alpha:!0,antialias:!0,preserveDrawingBuffer:!0});e.setSize(176,176),e.toneMapping=4;let t=new g6;t.add(new S9(`#dcd4ff`,`#8a5a60`,2.4));let n=new fS(`#ffe2c0`,3.6);n.position.set(-2,3,4),t.add(n);let r=new fS(`#8ab4ff`,2.5);r.position.set(3,2,-4),t.add(r),this.thumb={r:e,s:t,c:new sS(26,1,.1,50)}}let{r:i,s:a,c:o}=this.thumb,s=bA(e,t),c=new o6,l=new aA(s.geo,iA({...s.look,breath:0}),1,c);l.begin(),l.put(0,0,0,.5,1,.02),l.end(),l.mesh.castShadow=!1,a.add(c),s.geo.computeBoundingBox();let u=s.geo.boundingBox,d=u.max.y-u.min.y,f=Math.max(u.max.x-u.min.x,u.max.z-u.min.z)*.86,p=Math.max(d,f)/.4,m=(u.max.y+u.min.y)/2+s.look.hover;o.position.set(0,m+p*.2,p),o.lookAt(0,m,0),i.render(a,o);let h=i.domElement.toDataURL(`image/png`);return a.remove(c),l.mesh.geometry.dispose(),this.thumbs.set(n,h),h}screen(e,t,n){let r=new X(e,t,n).project(this.cam);return r.z>1||Math.abs(r.x)>1.1||Math.abs(r.y)>1.1?null:[(r.x+1)/2*innerWidth,(1-r.y)/2*innerHeight]}},sM=e=>e===0||e===3,cM=null,lM,uM,dM,fM,pM,mM=localStorage.getItem(`gk-mute`)===`1`,hM=0,gM=0,_M=!1,vM=e=>440*2**((e-69)/12);function yM(){if(cM){cM.state!==`running`&&cM.resume();return}cM=new AudioContext,lM=cM.createGain(),lM.gain.value=mM?0:.7;let e=cM.createDynamicsCompressor();lM.connect(e).connect(cM.destination),uM=cM.createGain(),uM.gain.value=.42,uM.connect(lM),dM=cM.createGain(),dM.gain.value=.5,dM.connect(lM),fM=cM.createConvolver();let t=cM.createBuffer(2,cM.sampleRate*2.6,cM.sampleRate);for(let e=0;e<2;e++){let n=t.getChannelData(e);for(let e=0;e<n.length;e++)n[e]=(Math.random()*2-1)*(1-e/n.length)**2.6}fM.buffer=t;let n=cM.createGain();n.gain.value=.4,fM.connect(n).connect(lM),pM=cM.createBuffer(1,cM.sampleRate,cM.sampleRate);let r=pM.getChannelData(0);for(let e=0;e<r.length;e++)r[e]=Math.random()*2-1;hM=cM.currentTime+.2,setInterval(tN,90)}var bM=()=>mM,xM=e=>{_M=e};document.addEventListener(`visibilitychange`,()=>{cM&&(document.hidden?cM.suspend():cM.resume())});function SM(e,t,n,r,i,a,o=.005,s=0,c=1,l=0){let u=cM.createOscillator(),d=cM.createGain();u.type=i,u.frequency.setValueAtTime(e,t),c!==1&&u.frequency.exponentialRampToValueAtTime(e*c,t+n),d.gain.setValueAtTime(0,t),d.gain.linearRampToValueAtTime(r,t+o),d.gain.exponentialRampToValueAtTime(1e-4,t+n);let f=u;if(l){let e=cM.createBiquadFilter();e.type=`lowpass`,e.frequency.value=l,u.connect(e),f=e}if(f.connect(d).connect(a),s){let e=cM.createGain();e.gain.value=s,d.connect(e).connect(fM)}u.start(t),u.stop(t+n+.05)}function CM(e,t,n,r,i,a,o,s=1){let c=cM.createBufferSource();c.buffer=pM,c.loop=!0;let l=cM.createBiquadFilter();l.type=a,l.frequency.setValueAtTime(r,e),s!==1&&l.frequency.exponentialRampToValueAtTime(r*s,e+t),l.Q.value=i;let u=cM.createGain();u.gain.setValueAtTime(n,e),u.gain.exponentialRampToValueAtTime(1e-4,e+t),c.connect(l).connect(u).connect(o),c.start(e,Math.random()),c.stop(e+t)}var wM=[[53,60,64,67,71],[55,59,62,67,69],[52,59,62,67,71],[57,60,64,67,72],[50,57,60,65,69],[55,62,65,69,72],[53,57,60,64,72],[48,55,62,64,67]],TM=2,EM=71,eN=()=>(EM=EM*16807%0x7fffffff)/0x7fffffff;function tN(){if(cM&&cM.state===`running`)for(hM<cM.currentTime-1&&(hM=cM.currentTime+.1);hM<cM.currentTime+.3;){let e=60/(_M?104:80)/2,t=gM%8,n=wM[Math.floor(gM/8)%8],r=hM+(t%2?e*.12:0);if(t===0){for(let t of n.slice(1))SM(vM(t),r,e*8.4,.032,`triangle`,uM,e*2,.5),SM(vM(t)*1.004,r,e*8.4,.014,`sawtooth`,uM,e*2.5,.3,1,900);SM(vM(n[0]-12),r,e*6,.2,`sine`,uM,.03)}if(t===5&&SM(vM(n[0]-5),r,e*3,.1,`sine`,uM,.03),eN()<(_M?.85:.6)){TM=Math.max(0,Math.min(6,TM+Math.floor(eN()*5)-2));let e=n[1+TM%4]+(TM>3?24:12);SM(vM(e),r,1.5,.075,`sine`,uM,.004,.7),SM(vM(e)*3.01,r,.35,.018,`sine`,uM,.002,.4)}_M?(t%4==0&&SM(105,r,.28,.34,`sine`,uM,.003,0,.42),t%4==2&&CM(r,.13,.08,1700,.9,`bandpass`,uM),CM(r,.04,.025,7500,1,`highpass`,uM),SM(vM(n[0]-12),r,e*.8,.05,`sawtooth`,uM,.005,0,1,420)):t%4==3&&eN()<.5&&CM(r,.07,.02,5200,1,`highpass`,uM),hM+=e,gM++}}var nN={};function rN(e,t=0,n=1){if(!cM||mM||cM.state!==`running`)return;let r=cM.currentTime,i=e===`fire`?.045:e===`kill`?.04:.02;if(r-(nN[e+t]??-1)<i)return;nN[e+t]=r;let a=dM,o=n;e===`fire`?[()=>CM(r,.16,.1*o,900,.8,`bandpass`,a,.4),()=>CM(r,.09,.09*o,2400,2,`bandpass`,a,.5),()=>SM(150,r,.14,.16*o,`triangle`,a,.002,0,.5),()=>{SM(1400,r,.08,.035*o,`square`,a,.001,0,.3),CM(r,.07,.06*o,5200,1,`highpass`,a)},()=>SM(520,r,.12,.09*o,`sine`,a,.002,0,1.9),()=>SM(1180,r,.2,.045*o,`sine`,a,.002,.2),()=>SM(240,r,.18,.09*o,`sine`,a,.01,.2,.6)][t]():e===`boom`?(CM(r,.28,.16*o,700,.6,`lowpass`,a,.25),SM(90,r,.22,.16*o,`sine`,a,.002,0,.5)):e===`kill`?(CM(r,.13,.08*o,1500,1,`bandpass`,a,.3),SM(1568,r+.03,.14,.03*o,`sine`,a)):e===`leak`?(SM(220,r,.6,.25,`sawtooth`,a,.01,.4,.4,700),SM(233,r,.6,.2,`sawtooth`,a,.01,.4,.4,700)):e===`level`?[76,83].forEach((e,t)=>SM(vM(e),r+t*.06,.3,.07,`sine`,a,.003,.4)):e===`ascend`?[60,64,67,72,76,79,84].forEach((e,t)=>SM(vM(e),r+t*.07,1.1,.09,`triangle`,a,.005,.8)):e===`bonded`?[67,71,74,79].forEach((e,t)=>SM(vM(e),r+t*.09,.8,.11,`sine`,a,.004,.7)):e===`fled`?[64,60,57].forEach((e,t)=>SM(vM(e),r+t*.1,.3,.08,`triangle`,a,.004,.3)):e===`star`?[84,88,91,96].forEach((e,t)=>SM(vM(e),r+t*.05,.9,.06,`sine`,a,.002,.9)):e===`wave`?(SM(98,r,1.6,.22,`sawtooth`,a,.12,.7,1,520),SM(147,r+.05,1.5,.16,`sawtooth`,a,.12,.7,1,620)):e===`pay`?[79,83,86].forEach((e,t)=>SM(vM(e),r+t*.05,.25,.05,`triangle`,a,.002,.2)):e===`place`?(SM(180,r,.16,.2,`sine`,a,.002,.1,.6),SM(660,r+.03,.2,.05,`sine`,a,.002,.3)):e===`deny`?SM(170,r,.16,.08,`square`,a,.003,0,.8,700):e===`tap`&&SM(720,r,.05,.05,`sine`,a,.002)}function Q(e,t={},...n){let r=document.createElement(e);for(let e in t)e.startsWith(`on`)?r.addEventListener(e.slice(2),t[e]):e===`style`?r.style.cssText=t[e]:t[e]!==!1&&t[e]!=null&&r.setAttribute(e,t[e]===!0?``:t[e]);for(let e of n)e&&r.append(e);return r}var iN={el0:`M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 2-4 2-7 2 1 3 2 3 4 1-2 2-5 1-9z`,el1:`M4 20C4 9 10 4 20 4c0 10-5 16-13 15l5-8-8 9z`,el2:`M2 20 9 6l4 7 2-3 7 10z`,el3:`M14 2 4 14h6l-2 8 11-13h-7z`,el4:`M12 2c4 6 7 9 7 13a7 7 0 0 1-14 0c0-4 3-7 7-13z`,el5:`M12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zM11 1h2v4h-2zM11 19h2v4h-2zM1 11h4v2H1zM19 11h4v2h-4zM4 5.400 5.400 4 8 6.600 6.600 8zM16 17.400 17.400 16 20 18.600 18.600 20zM18.600 4 20 5.400 17.400 8 16 6.600zM6.600 16 8 17.400 5.400 20 4 18.600z`,el6:`M15 2a10 10 0 1 0 7 14A9 9 0 0 1 15 2z`,gold:`M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18zm0 4-3.500 5 3.500 5 3.500-5z`,heart:`M8 9h8l-1.200 11H9.200zM7 8l5-6 5 6z`,home:`M3 12 12 4l9 8h-3v8H6v-8z`,tree:`M12 2a6 6 0 0 1 5 9 4 4 0 0 1-3 6v5h-4v-5a4 4 0 0 1-3-6 6 6 0 0 1 5-9z`,gear:`M10 2h4l.6 3 2.400 1.400 2.900-1 2 3.400L19.600 11v2l2.300 2.200-2 3.400-2.900-1-2.400 1.400-.6 3h-4l-.6-3L7 17.600l-2.900 1-2-3.400L4.400 13v-2L2.100 8.800l2-3.400 2.900 1L9.400 5zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z`,pause:`M6 4h4v16H6zM14 4h4v16h-4z`,play:`M6 3l15 9-15 9z`,book:`M4 3h7l1 1 1-1h7v17h-7l-1 1-1-1H4zm7 3H6v11h5zm2 0v11h5V6z`,chat:`M3 4h18v13H10l-5 4v-4H3z`,turn:`M12 4a8 8 0 1 1-7.700 10h2.800A5.300 5.300 0 1 0 12 6.700V10L6 5.500 12 1z`};function aN(e,t=`currentColor`){let n=document.createElementNS(`http://www.w3.org/2000/svg`,`svg`);n.setAttribute(`viewBox`,`0 0 24 24`),n.setAttribute(`class`,`ic`),n.setAttribute(`aria-hidden`,`true`);let r=document.createElementNS(n.namespaceURI,`path`);return r.setAttribute(`d`,iN[e]),r.setAttribute(`fill`,t),r.setAttribute(`fill-rule`,`evenodd`),n.append(r),n}var oN=e=>aN(`el`+e,ic[e]),sN={bolt:`Single shots`,lob:`Splash`,chain:`Chains between foes`,nova:`Hits all around it`,beam:`Beam that grows`,lance:`Pierces a line`},cN=[`First in line`,`Healthiest`,`Closest`,`Best matchup`],lN=e=>e>=1e6?(e/1e6).toFixed(1)+`M`:e>=1e4?(e/1e3).toFixed(1)+`k`:String(Math.round(e)),uN=class{view;act;root=document.getElementById(`ui`);ses=null;sel=null;placing=null;fusing=0;ghost=-1;touch=matchMedia(`(pointer: coarse)`).matches;keys={};el={};armed=0;constructor(e,t){this.view=e,this.act=t}name(){return localStorage.getItem(`gk-name`)??``}playerName(){return(this.name()||`Keeper`).slice(0,16)}title(e=``){this.ses=null,this.sel=null,this.placing=null;let t=Q(`input`,{value:this.name(),placeholder:`Your name`,maxlength:16,"aria-label":`Your name`,autocomplete:`off`,oninput:e=>localStorage.setItem(`gk-name`,e.target.value.trim())}),n=Q(`input`,{placeholder:`Code`,maxlength:7,"aria-label":`Game code`,autocapitalize:`characters`,autocomplete:`off`,style:`text-transform:uppercase;letter-spacing:.1em`,onkeydown:e=>{e.key===`Enter`&&r()}}),r=()=>{let e=o0(n.value);e.length===6?this.act.join(e):this.toast(`A code has six letters or numbers`,`bad`)};this.root.replaceChildren(Q(`div`,{class:`menu`},Q(`div`,{class:`box title`},Q(`h1`,{},`Glimmerkeep`),Q(`p`,{class:`sub`},`Befriend creatures. Raise them. Hold the light against the Hollow.`),e&&Q(`p`,{class:`sub`,style:`color:var(--amber)`},e),Q(`div`,{class:`panel`},t,Q(`button`,{class:`go`,onclick:()=>this.act.solo()},`Play solo`),Q(`button`,{onclick:()=>this.act.host()},`Create a game for friends`),Q(`div`,{class:`row`},n,Q(`button`,{onclick:r},`Join`)),Q(`button`,{style:`background:none;border:0;color:var(--dim)`,onclick:()=>this.codex()},`How to play and creatures`)))),Q(`div`,{class:`feed`})),this.el={feed:this.root.querySelector(`.feed`)}}setup(e){this.ses=e;let t=e.role!==`client`,n=e.opt,r=e.role!==`solo`,i=location.origin+location.pathname+`#join=`+e.code,a=(n,r,i,a)=>Q(`div`,{},Q(`div`,{class:`dim`,style:`margin-bottom:5px`},n),Q(`div`,{class:`seg`},...r.map((n,r)=>Q(`button`,{class:r===i?`on`:``,disabled:!t,"aria-pressed":String(r===i),onclick:()=>{a(r),this.setup(e)}},n))));this.root.replaceChildren(Q(`div`,{class:`menu`},Q(`div`,{class:`box wide`},Q(`div`,{class:`panel`},Q(`h2`,{style:`font-size:26px`},e.role===`solo`?`Solo game`:t?`Your game`:`Joining a game`),r&&Q(`div`,{class:`disp code`},e.code),r&&t&&Q(`button`,{onclick:async()=>{try{navigator.share&&this.touch?await navigator.share({title:`Glimmerkeep`,text:`Join my game with code `+e.code,url:i}):(await navigator.clipboard.writeText(i),this.toast(`Link copied`))}catch{}}},this.touch?`Share link`:`Copy link`),r&&Q(`p`,{class:`dim`,style:`text-align:center`,id:`netstatus`},e.status),r&&e.seats.length>0&&Q(`div`,{},...e.seats.map((t,n)=>Q(`div`,{class:`seat`},Q(`span`,{class:`dot`,style:`background:`+S[n]}),Q(`span`,{class:`grow`},t.name),Q(`span`,{class:`dim`},n===e.me?`You`:n===0?`Host`:``))),e.seats.length<6&&Q(`div`,{class:`seat dim`},`Room for `+(6-e.seats.length)+` more`)),r&&a(`Rules`,[`Together`,`Rivals`],n.mode,t=>e.setOptions({mode:t})),r&&Q(`p`,{class:`dim`},n.mode?`Everyone guards their own lights. Send raids at each other. Last keeper standing wins.`:`Share one pool of lights and survive 40 waves side by side.`),(t||e.seats.length>0)&&a(`Island`,_.map(e=>e.name),n.map,t=>e.setOptions({map:t})),(t||e.seats.length>0)&&Q(`p`,{class:`dim`},_[n.map].desc),(t||e.seats.length>0)&&a(`Difficulty`,x.map(e=>e.name),n.diff,t=>e.setOptions({diff:t})),t?Q(`button`,{class:`go`,onclick:()=>e.start()},r&&e.seats.length<2?`Start alone`:`Start`):e.seats.length>0&&Q(`p`,{style:`text-align:center`},`Waiting for `+e.seats[0].name+` to start`),Q(`button`,{onclick:()=>this.act.leave()},`Back`)))),Q(`div`,{class:`feed`})),this.el={feed:this.root.querySelector(`.feed`)}}netStatus(e){let t=document.getElementById(`netstatus`);t&&(t.textContent=e)}game(e){this.ses=e,this.sel=null,this.placing=null,this.keys={},this.fusing=0;let t=this.el={},n=(e,n,r=`div`)=>t[e]=Q(r,{class:n}),r=e.role!==`client`,i=(e,t,n)=>Q(`button`,{"aria-label":t,title:t,onclick:()=>{rN(`tap`),n()}},aN(e));t.speed=Q(`button`,{"aria-label":`Game speed`,title:`Game speed`,onclick:()=>{e.setSpeed(e.speed%3+1),t.speed.textContent=e.speed+`×`}},`1×`),t.pause=Q(`button`,{"aria-label":`Pause`,title:`Pause`,onclick:()=>{e.setPaused(!e.paused)}},aN(`pause`)),this.root.replaceChildren(n(`pops`,`pops`),Q(`div`,{class:`top`},n(`wave`,`wave panel`),n(`purse`,`purse panel`),Q(`div`,{class:`tools`},r&&t.speed,r&&t.pause,e.role!==`solo`&&i(`chat`,`Chat`,()=>this.chat()),Q(`button`,{class:`bk`,"aria-label":`Creatures`,title:`Creatures`,onclick:()=>this.codex()},aN(`book`)),i(`gear`,`Settings`,()=>this.settings()))),n(`side`,`side`),n(`feed`,`feed`),t.nav=Q(`div`,{class:`nav`},Q(`button`,{onclick:()=>{this.view.goHome(e.me),rN(`tap`)}},aN(`home`),`Island`),Q(`button`,{onclick:()=>{this.view.goWilds(),rN(`tap`)}},aN(`tree`),`Wilds`),Q(`button`,{"aria-label":`Turn the view`,onclick:()=>{this.view.yaw+=Math.PI/4}},aN(`turn`),`Turn`)),t.dock=Q(`div`,{class:`dock`},n(`card`,``),n(`bench`,`bench panel`))),e.state.p[e.me].picked||this.starter(),this.update()}put(e,t,n){if(this.keys[e]===t||!this.el[e])return;this.keys[e]=t;let r=this.el[e],i=r.scrollLeft;r.replaceChildren(...n().filter(Boolean)),r.scrollLeft=i}update(){let e=this.ses,t=e?.state;if(!e||!t||!this.el.wave)return;let n=t.p[e.me],r=t.phase===0,a=r?t.wave+1:t.wave,o=n.en.length+n.sp.length,s=Math.max(0,Math.ceil(t.timer/20)),c=t.p.filter(e=>e.alive&&e.here&&!e.ready).length;this.put(`wave`,[a,r,r?s:o,n.ready,c].join(),()=>[Q(`div`,{class:`row`},Q(`span`,{class:`disp grow`},r?`Wave `+a+` in `+s:`Wave `+a),r?Q(`button`,{class:n.ready?``:`go`,style:`min-height:36px;padding:0 12px`,disabled:!!n.ready||!n.alive,title:`Space`,onclick:()=>e.cmd(`ready`)},n.ready?`Waiting for `+c:`Ready`):Q(`span`,{class:`dim num`},o+` left`)),Q(`div`,{class:`foes`},...E(t.cfg.seed,a).map(e=>Q(`span`,{title:h[e.k].note},oN(e.el),` `+(e.n>1?e.n+` `:``)+h[e.k].name)))]);let l=t.cfg.mode?n.lives:t.lives;this.put(`purse`,[n.gold,n.inc,l,t.wave].join(),()=>[Q(`div`,{title:`Lights left`},Q(`b`,{class:`num`,style:l<=10?`color:var(--bad)`:``},aN(`heart`,`#ffbe55`),` `+l),Q(`small`,{},`lights`)),Q(`div`,{title:`Gold`},Q(`b`,{class:`num`},aN(`gold`,`#ffbe55`),` `+lN(n.gold)),Q(`small`,{},`gold`)),Q(`div`,{title:`Paid after each wave, plus 5% interest on what you keep`},Q(`b`,{class:`num`},`+`+(n.inc+a*5)),Q(`small`,{},`per wave`))]),this.put(`side`,JSON.stringify(t.p.map(e=>[e.lives,e.alive,e.here,e.kills,e.tw.length,e.gold>109,e.gold>39,e.gold>239]))+t.wave,()=>[...t.p.length>1?t.p.map((e,n)=>Q(`button`,{class:`pl`+(e.alive?``:` out`),onclick:()=>this.view.goHome(n),title:`Look at this island`},Q(`span`,{class:`dot`,style:`background:`+S[n]}),Q(`span`,{class:`grow`},e.name+(e.here?``:` (away)`)),Q(`span`,{class:`num dim`},String(t.cfg.mode?e.alive?e.lives:`out`:e.kills)))):[],...t.cfg.mode===1&&n.alive&&t.wave>0?g.map((t,r)=>Q(`button`,{class:`pl`,disabled:n.gold<t.cost,title:`Send at the next rival. Raises your income by `+t.income,onclick:()=>e.cmd(`raid`,{k:r})},Q(`span`,{class:`grow`},t.name),Q(`span`,{class:`num`,style:`color:var(--amber)`},String(t.cost)),Q(`span`,{class:`num`,style:`color:var(--good)`},`+`+t.income))):[]]);let u=this.sel?.t===`bench`?this.sel.id:0;this.put(`bench`,n.bench.map(e=>[e.id,e.st,e.lv]).join(`|`)+`/`+u+`/`+this.placing?.id,()=>Array.from({length:Math.max(n.bench.length,this.touch?Math.min(8,n.bench.length+1):8)},(e,t)=>{let r=n.bench[t];return r?Q(`button`,{class:`slot`+(u===r.id||this.placing?.id===r.id?` sel`:``),style:`border-color:`+(u===r.id?``:i[f[r.sp].rar]+`88`),"aria-label":f[r.sp].names[r.st]+`, level `+r.lv,onclick:()=>this.clickBench(r.id)},Q(`img`,{src:this.view.portrait(r.sp,r.st),alt:``}),oN(f[r.sp].el),Q(`em`,{},String(r.lv))):Q(`div`,{class:`slot`})})),this.card(t,e,n),this.keys.pz!==String(e.paused)&&(this.keys.pz=String(e.paused),this.el.pause.replaceChildren(aN(e.paused?`play`:`pause`)),e.paused&&this.toast(`Paused`,`big`)),this.el.speed.textContent=e.speed+`×`}clickBench(e){if(rN(`tap`),this.fusing&&this.fusing!==e)return this.ses.cmd(`fuse`,{id:this.fusing,b:e}),this.fusing=0,this.sel=null,this.update();this.fusing=0,this.placing?.id===e?(this.placing=null,this.sel=null):(this.sel={t:`bench`,id:e},this.placing={id:e,move:!1},this.ghost=-1,this.view.goHome(this.ses.me)),this.update()}cancel(){this.placing=null,this.sel=null,this.fusing=0,this.ghost=-1,this.update()}placeAt(e){let t=this.ses,n=t.state;this.placing&&(pe(n,n.p[t.me],e)?(this.touch&&this.ghost!==e?(this.ghost=e,this.view.hover={kind:`cell`,seat:t.me,c:e},rN(`tap`)):(t.cmd(this.placing.move?`move`:`place`,{id:this.placing.id,c:e}),this.sel=this.placing.move?{t:`tower`,seat:t.me,id:this.placing.id}:null,this.placing=null,this.ghost=-1),this.update()):rN(`deny`))}card(e,t,n){let r=this.sel,o=this.el.card,s,c=!1,u;r?.t===`tower`?(s=e.p[r.seat]?.tw.find(e=>e.id===r.id),c=r.seat===t.me):r?.t===`bench`?(s=n.bench.find(e=>e.id===r.id),c=!0):r?.t===`wild`&&(u=e.wild.find(e=>e.id===r.id)),r&&!s&&!u&&(this.sel=null,this.placing=null);let p=r?.t===`tower`&&s?s:null,m=s?[n.gold>=re(s),n.gold>=ie(s)]:[];this.view.selected=p?.id??0;let h=innerWidth>760,g=!!this.placing,_=!r||!s&&!u?``:JSON.stringify([r,s&&[s.st,s.lv,Math.floor(s.xp/ne(s.lv)*20),p?.mode,p&&Math.round(p.bd*50),p&&Math.round(p.bs*50),Math.floor(s.dealt/50),s.kills],m,u&&[u.by,n.luck,n.k.g===u.id,n.gold>=a[f[u.sp].rar]],this.placing,this.ghost,this.fusing,this.armed,n.bench.length,h]);if(this.keys.card===_)return;if(this.keys.card=_,this.el.dock.classList.toggle(`has`,!!_),this.el.dock.classList.toggle(`busy`,g||!!this.fusing),this.el.dock.classList.toggle(`far`,!!_&&r?.t!==`bench`&&!g),this.el.nav.classList.toggle(`up`,!!_),!_){o.className=``,o.replaceChildren();return}let v=f[(s??u).sp],y=s?.st??0,b=Q(`button`,{class:`x`,"aria-label":`Close`,onclick:()=>this.cancel()},`×`);if(g&&!h||this.fusing){o.className=`hint panel`;let e=this.ghost>=0;o.replaceChildren(Q(`span`,{},this.fusing?`Pick a second `+rh[v.rar].toLowerCase()+` creature to fuse with`:e?v.names[y]+` goes here?`:`Tap a tile for `+v.names[y]),...e&&!this.fusing?[Q(`button`,{class:`go`,onclick:()=>this.placeAt(this.ghost)},`Place`)]:[],Q(`button`,{onclick:()=>{this.placing=null,this.fusing=0,this.ghost=-1,this.update()}},this.fusing?`Cancel`:`Options`));return}o.className=`card panel`;let x=[sN[v.atk]],S=1+y*.45,C=e=>Math.round(e*S*100)+`%`;v.slow&&x.push(`Slows `+Math.round(Math.min(.65,v.slow*S)*100)+`%`),v.burn&&x.push(`Burns`),v.poison&&x.push(`Poisons`),v.stun&&x.push(`Stuns `+(v.stun*S).toFixed(1)+`s`),v.crit&&x.push(Math.round(v.crit*100)+`% crits`),v.vuln&&x.push(`Marks +`+C(v.vuln)),v.auraDmg&&x.push(`Neighbours +`+C(v.auraDmg)+` damage`),v.auraSpd&&x.push(`Neighbours +`+C(v.auraSpd)+` speed`),v.gold&&x.push(`Extra gold`);let w=Q(`div`,{},Q(`h3`,{},v.names[y]),Q(`div`,{class:`meta`},Q(`span`,{},oN(v.el),` `+d[v.el]),Q(`span`,{style:`color:`+i[v.rar]},rh[v.rar]),s&&Q(`span`,{},`Level `+s.lv)),s&&Q(`div`,{class:`xp`},Q(`i`,{style:`width:`+Math.min(100,s.xp/ne(s.lv)*100)+`%`})),s&&Q(`div`,{class:`meta num`},Q(`span`,{},lN(P(s)*(1+(p?.bd??0)))+` damage`),Q(`span`,{},((1+(p?.bs??0))/v.cd).toFixed(1)+`/s`),Q(`span`,{},se(s).toFixed(1)+` range`),s.kills>0&&Q(`span`,{class:`dim`},s.kills+` defeated`)),Q(`div`,{class:`meta dim`},x.join(` · `)),Q(`p`,{class:`blurb`,style:`font-size:13px;margin-top:3px`},v.blurb)),T=Q(`div`,{class:`acts`}),E=(e,t,n=!0,r=``,i=``)=>T.append(Q(`button`,{class:r,disabled:!n,title:i,onclick:()=>{t(),this.armed=0,this.keys.card=`-`,this.update()}},e));if(u){let e=a[v.rar],r=n.k.g===u.id;E(r?`On the way`:`Bond for `+e+` gold`,()=>t.cmd(`bond`,{id:u.id}),!r&&n.gold>=e&&n.bench.length<8&&!u.by,`go`,`You only pay if it works`),T.append(Q(`span`,{class:`dim`,style:`align-self:center`},ee(n,u.sp)+`% chance`+(n.bench.length>=8?`, satchel full`:``)))}else if(s&&c){let r=s.id,i=s;ae(s)?E(`Ascend, `+ie(s),()=>t.cmd(`ascend`,{id:r}),m[1],`go`,`G`):y+1<v.names.length&&E(`Ascends at level `+l[y],()=>{},!1),s.lv<40&&E(`Feed, `+re(s),()=>t.cmd(`feed`,{id:r}),m[0],``,`F: one level`),p?(E(`Aim: `+cN[p.mode],()=>t.cmd(`mode`,{id:r,m:(p.mode+1)%4}),!0,``,`T`),E(`Move`,()=>{this.placing={id:r,move:!0},this.ghost=-1},!0,``,`M`),E(`Recall`,()=>t.cmd(`recall`,{id:r}),n.bench.length<8)):(h||E(`Place`,()=>{this.placing={id:r,move:!1}}),v.rar<2&&n.bench.some(e=>e.id!==r&&f[e.sp].rar===v.rar)&&E(`Fuse`,()=>{this.fusing=r,this.placing=null},!0,``,`Two of one rarity become one of the next`),e.p.forEach((e,n)=>{n!==t.me&&e.alive&&E(`Give to `+e.name,()=>t.cmd(`gift`,{id:r,to:n}))})),T.append(Q(`button`,{style:this.armed===r?`color:var(--bad)`:``,onclick:()=>{this.armed===r?(t.cmd(`release`,{id:r}),this.sel=null,this.placing=null,this.armed=0):this.armed=r,this.update()}},this.armed===r?`Really release?`:`Release, +`+oe(i)))}else p&&r?.t===`tower`&&T.append(Q(`span`,{class:`dim`},`Guarding `+e.p[r.seat].name+`’s island`));o.replaceChildren(Q(`img`,{src:this.view.portrait((s??u).sp,y),alt:``}),w,b,T)}veil(...e){let t=Q(`div`,{class:`veil`},...e);return this.root.append(t),t}starter(){let e=this.veil(Q(`div`,{class:`sheet panel`},Q(`h2`,{},`Who walks beside you first?`),Q(`p`,{class:`dim`},`Each keeper begins with one companion. More are waiting in the Wilds.`),Q(`div`,{class:`starters`},...p.map(t=>{let n=f[t];return Q(`button`,{onclick:()=>{this.ses.cmd(`starter`,{sp:t}),yM(),rN(`bonded`),e.remove(),this.tips()}},Q(`img`,{src:this.view.portrait(t,0),alt:``}),Q(`span`,{class:`disp`,style:`font-size:17px`},n.names[0]),Q(`span`,{},oN(n.el),` `+d[n.el]),Q(`small`,{},sN[n.atk]))}))))}tips(){if(localStorage.getItem(`gk-tips`))return;localStorage.setItem(`gk-tips`,`1`);let e=this.touch?`Tap`:`Click`;setTimeout(()=>this.toast(e+` your creature below, then a tile beside the road`),600),setTimeout(()=>this.toast(`Visit the Wilds and `+e.toLowerCase()+` a creature to befriend it`),9e3),setTimeout(()=>this.toast(`A fallen star hides in the Wilds every wave. Look for the twinkle`),19e3)}codex(){let e=this.veil(Q(`div`,{class:`sheet panel`},Q(`div`,{class:`row`},Q(`h2`,{class:`grow`},`Keeper’s book`),Q(`button`,{onclick:()=>e.remove()},`Close`)),Q(`p`,{},`The Hollow march down your road toward the Heartlight. Place creatures beside the road to stop them. Your keeper lives in the Wilds: send them to a creature to bond with it. You pay only when a bond succeeds, and each failure makes the next try likelier.`),Q(`p`,{},`Creatures earn experience by fighting, or can be fed gold. At levels `+l.join(` and `)+` they can ascend. Two of the same rarity can be fused into one of the next. You may keep only one Ancient. Unspent gold earns 5% interest each wave.`),Q(`h3`,{style:`font-size:20px`},`What beats what`),Q(`div`,{class:`chart`},...[[0,1],[1,2],[2,3],[3,4],[4,0],[5,6],[6,5]].map(([e,t])=>Q(`span`,{},oN(e),` `+d[e]+` beats `,oN(t),` `+d[t]))),!this.touch&&Q(`p`,{class:`dim`},`Keys: W A S D to move, Q and E to turn, wheel to zoom, 1 home, 2 Wilds, Space ready, F feed, G ascend, M move, T aim, Esc cancel.`),Q(`h3`,{style:`font-size:20px`},`The Hollow`),Q(`div`,{class:`chart`},...h.map(e=>Q(`span`,{},Q(`b`,{},e.name+`: `),e.note))),Q(`h3`,{style:`font-size:20px`},`Creatures`),Q(`div`,{class:`codex`}))),t=e.querySelector(`.codex`),n=0,r=()=>{if(!e.isConnected||n>=f.length)return;let a=f[n];t.append(Q(`div`,{class:`sp`},Q(`div`,{class:`im`},...a.names.map((e,t)=>Q(`img`,{src:this.view.portrait(n,t),alt:``}))),Q(`b`,{},a.names.join(`, `)),Q(`div`,{},oN(a.el),` `+d[a.el]+` · `,Q(`span`,{style:`color:`+i[a.rar]},rh[a.rar]),` · `+sN[a.atk]),Q(`div`,{class:`dim`},a.blurb))),n++,setTimeout(r,16)};r()}settings(){let e=+(localStorage.getItem(`gk-quality`)??2),t=this.veil(Q(`div`,{class:`sheet sm panel`},Q(`h2`,{},`Settings`),Q(`div`,{class:`dim`},`Graphics`),Q(`div`,{class:`seg`},...[`Light`,`Balanced`,`Full`].map((n,r)=>Q(`button`,{class:r===e?`on`:``,onclick:()=>{this.view.setQuality(r),t.remove(),this.settings()}},n))),Q(`button`,{onclick:()=>{(function(e){mM=e,localStorage.setItem(`gk-mute`,e?`1`:`0`),cM&&lM.gain.setTargetAtTime(e?0:.7,cM.currentTime,.05)})(!bM()),t.remove(),this.settings()}},bM()?`Turn sound on`:`Turn sound off`),this.ses&&this.ses.role===`host`&&Q(`p`,{class:`dim`},`You are hosting. Keep this page open, or the game stops for everyone.`),Q(`button`,{onclick:()=>{t.remove(),this.codex()}},`How to play and creatures`),Q(`button`,{onclick:()=>{t.remove(),this.act.leave()}},`Leave game`),Q(`button`,{class:`go`,onclick:()=>t.remove()},`Back to the game`)))}chat(){if(this.root.querySelector(`.chat`))return;let e=Q(`input`,{maxlength:140,placeholder:`Say something`,"aria-label":`Message`,autocomplete:`off`}),t=Q(`form`,{class:`chat`,onsubmit:n=>{n.preventDefault(),this.ses?.chat(e.value),t.remove()}},e,Q(`button`,{class:`go`},`Send`));this.el.dock.prepend(t),e.focus(),e.addEventListener(`blur`,()=>setTimeout(()=>t.remove(),200))}hostLost(e){this.root.querySelector(`.lost`)?.remove();let t=this.veil(Q(`div`,{class:`sheet sm panel`},Q(`h2`,{},`Lost touch with the host`),Q(`p`,{},`Trying to reconnect. If they are gone, you can carry on alone from this exact moment.`),Q(`button`,{class:`go`,onclick:()=>{t.remove(),e()}},`Carry on alone`),Q(`button`,{onclick:()=>this.act.leave()},`Leave`)));t.classList.add(`lost`)}found(){this.root.querySelector(`.lost`)?.remove()}over(e){let t=e.state,n=t.p[e.me],r=t.p.flatMap(e=>e.tw).sort((e,t)=>t.dealt-e.dealt)[0],i=e.role!==`client`,a=t.over===1||t.over===3&&n.place===1,o=this.veil(Q(`div`,{class:`sheet sm panel`,style:`text-align:center`},Q(`h2`,{style:`color:var(--amber)`},t.over===1?`Dawn breaks`:t.over===2?`The light goes out`:a?`Last keeper standing`:`Rivals decided`),Q(`p`,{},t.over===1?`You held the light through 40 waves.`:t.over===2?`You reached wave `+t.wave+`.`:t.p.slice().sort((e,t)=>e.place-t.place).map(e=>e.place+`. `+e.name).join(`   `)),r&&Q(`img`,{src:this.view.portrait(r.sp,r.st),alt:``,style:`width:130px;margin:auto`}),r&&Q(`p`,{class:`dim`},`Finest guardian: `+f[r.sp].names[r.st]+`, `+lN(r.dealt)+` damage`),t.over===1&&i&&Q(`button`,{class:`go`,onclick:()=>{o.remove(),e.cmd(`endless`)}},`Keep going, endless`),i&&Q(`button`,{class:t.over===1?``:`go`,onclick:()=>e.toLobby()},`Play again`),!i&&Q(`p`,{},`Waiting for the host`),Q(`button`,{onclick:()=>this.act.leave()},`Leave`)));o.classList.add(`over`)}toast(e,t=``,n=3400){let r=this.el.feed;if(!r)return;let i=Q(`div`,{class:`toast `+t,role:`status`},e);for(r.append(i);r.children.length>4;)r.firstChild.remove();setTimeout(()=>i.remove(),n)}pop(e,t,n){let r=this.el.pops;if(!r||r.children.length>24)return;let i=Q(`div`,{class:`pop num`,style:`left:${e}px;top:${t}px`},n);r.append(i),setTimeout(()=>i.remove(),900)}},dN=document.getElementById(`view`);localStorage.getItem(`gk-quality`)||localStorage.setItem(`gk-quality`,matchMedia(`(pointer: coarse)`).matches?`1`:`2`);var fN;try{fN=new oM(dN)}catch(e){throw document.getElementById(`ui`).textContent=`Glimmerkeep needs WebGL, which this browser has turned off.`,e}var pN=null,mN=!1,hN=null,$=new uN(fN,{solo:()=>gN(`solo`),host:()=>gN(`host`,Array.from(crypto.getRandomValues(new Uint8Array(6)),e=>a0[e%32]).join(``)),join:e=>gN(`client`,e),leave:()=>{pN?.close(),pN=null,mN=!1,hN?.release?.(),history.replaceState(null,``,location.pathname),fN.build(3,0,0),$.title()}});function gN(e,t=``){yM(),pN?.close();let n=pN=new l0(e,$.playerName(),t);window.__gk={ses:n,view:fN,ui:$},n.onLobby=()=>{n.state||(mN=!1,$.setup(n))},n.onStatus=e=>$.netStatus(e),n.onStart=async()=>{let e=n.state.cfg;fN.build(e.names.length,e.map,n.me),mN=!0,$.game(n);try{hN=await navigator.wakeLock?.request(`screen`)}catch{}},n.onSnapshot=()=>{$.found(),$.update()},n.onHostLost=()=>{n.state?$.hostLost(()=>n.continueAlone()):$.title(`The host closed the game.`)},n.onChat=(e,t)=>$.toast(n.seats[e]?.name+`: `+t,``,7e3),n.onEvents=e=>function(e,t){let n=e.state;document.hidden||fN.events(t,n);for(let r of t){let t=r.p===e.me,i=t?1:.25,a=n.p[r.p]?.name;switch(r.e){case`fire`:t&&!document.hidden&&rN(`fire`,+r.el,.8);break;case`boom`:t&&rN(`boom`,0,.7);break;case`kill`:if(t){rN(`kill`);let t=fN.toWorld(e.me,+r.x,+r.z,1.2),n=fN.screen(t.x,t.y,t.z);n&&!document.hidden&&$.pop(n[0],n[1],`+`+r.g)}break;case`leak`:(t||!n.cfg.mode)&&rN(`leak`);break;case`level`:t&&rN(`level`);break;case`ascend`:rN(`ascend`,0,i),$.toast((t?`Your`:a+`’s`)+` companion became `+f[+r.sp].names[+r.st]);break;case`bonded`:t?(rN(`bonded`),$.toast(f[+r.sp].names[0]+` joins you`)):f[+r.sp].rar>1&&$.toast(a+` befriended `+f[+r.sp].names[0]);break;case`fled`:t&&(rN(`fled`),$.toast(f[+r.sp].names[0]+(r.gone?` slipped away for good`:` got spooked. Your next try is likelier`)));break;case`lost`:t&&$.toast(`It is already gone`);break;case`starfound`:t&&rN(`star`),$.toast((t?`You`:a)+` found the fallen star: `+(r.g?r.g+` gold`:f[+r.sp].names[0]));break;case`ancient`:rN(`star`),$.toast(`An Ancient has entered the Wilds`,`big`,5e3);break;case`fused`:t&&(rN(`ascend`),$.toast(`The shrine gives you `+f[+r.sp].names[0]));break;case`gift`:+r.to===e.me&&(rN(`bonded`),$.toast(a+` gave you `+f[+r.sp].names[+r.st]));break;case`raid`:+r.to===e.me?(rN(`wave`),$.toast(a+` sends a `+g[+r.k].name+` at you`,`bad`)):t&&$.toast(`Raid sent to `+n.p[+r.to].name);break;case`placed`:t&&rN(`place`);break;case`deny`:t&&(rN(`deny`),$.toast(String(r.m),`bad`));break;case`pay`:t&&(rN(`pay`),$.toast(`Wave cleared, +`+r.n+` gold`));break;case`wave`:rN(`wave`),xM(!0),$.toast(`Wave `+r.w,`big`,2200);break;case`fallen`:$.toast(a+`’s light has gone out`,`big`);break;case`win`:case`lose`:case`rivalend`:xM(!1),setTimeout(()=>{pN===e&&n.over&&$.over(e)},1200)}}n.phase===0&&xM(!1)}(n,e),$.setup(n)}var _N=new Map,vN=null,yN=!1,bN=0,xN=0,SN=0,CN={id:0,t:0};dN.addEventListener(`pointerdown`,e=>{if(yM(),document.activeElement?.blur?.(),dN.setPointerCapture(e.pointerId),_N.set(e.pointerId,{x:e.clientX,y:e.clientY}),_N.size===1)vN={x:e.clientX,y:e.clientY,t:performance.now()},yN=!1,SN=e.button;else{yN=!0;let[e,t]=[..._N.values()];bN=Math.hypot(e.x-t.x,e.y-t.y),xN=Math.atan2(t.y-e.y,t.x-e.x)}}),dN.addEventListener(`pointermove`,e=>{let t=_N.get(e.pointerId);if(!t){mN&&pN?.state&&e.pointerType!==`touch`&&(fN.hover=fN.pick(e.clientX,e.clientY,pN.state),dN.style.cursor=fN.hover&&fN.hover.kind!==`ground`&&(fN.hover.kind!==`cell`||fN.placing)?`pointer`:`default`);return}let n=t.x,r=t.y;if(t.x=e.clientX,t.y=e.clientY,mN){if(_N.size===1&&vN)!yN&&Math.hypot(e.clientX-vN.x,e.clientY-vN.y)>(e.pointerType===`touch`?11:5)&&(yN=!0,fN.groundDrag(vN.x,vN.y,n,r)),yN&&(SN===2?(fN.yaw-=(t.x-n)*.006,fN.pitch=Math.min(1.45,Math.max(.35,fN.pitch+(t.y-r)*.005))):fN.groundDrag(n,r,t.x,t.y));else if(_N.size===2){let[e,i]=[..._N.values()],a=Math.hypot(e.x-i.x,e.y-i.y),o=Math.atan2(i.y-e.y,i.x-e.x);bN>0&&a>0&&fN.zoom(bN/a);let s=o-xN;s=Math.atan2(Math.sin(s),Math.cos(s)),fN.yaw+=s,bN=a,xN=o,fN.groundDrag((n+(t===e?i.x:e.x))/2,(r+(t===e?i.y:e.y))/2,(e.x+i.x)/2,(e.y+i.y)/2)}}});var wN=e=>{_N.delete(e.pointerId)&&_N.size===0?(vN&&!yN&&e.type===`pointerup`&&function(e,t,n){let r=pN,i=r?.state;if(!mN||!r||!i)return;if(n===2)return $.cancel();let a=fN.pick(e,t,i);if($.placing)a?.kind===`cell`&&a.seat===r.me?$.placeAt(a.c):a&&a.kind===`cell`||$.cancel();else{if(a?.kind===`tower`)$.sel={t:`tower`,seat:a.seat,id:a.id},rN(`tap`);else if(a?.kind===`wild`){let e=CN.id===a.id&&performance.now()-CN.t<4e3;CN={id:a.id,t:performance.now()},$.sel={t:`wild`,id:a.id},rN(`tap`),e&&r.cmd(`bond`,{id:a.id})}else $.sel=null,a?.kind===`star`&&i.star?r.cmd(`walk`,{x:i.star.x,z:i.star.z}):a?.kind===`ground`&&(r.cmd(`walk`,{x:a.x,z:a.z}),fN.fx.ring(a.x,.1,a.z,.2,1.3,.4,fN.accent));$.update()}}(e.clientX,e.clientY,SN),vN=null):_N.size===1&&(vN={...[..._N.values()][0],t:0},yN=!0)};dN.addEventListener(`pointerup`,wN),dN.addEventListener(`pointercancel`,wN),dN.addEventListener(`contextmenu`,e=>e.preventDefault()),dN.addEventListener(`wheel`,e=>{e.preventDefault(),mN&&fN.zoom(Math.exp(Math.max(-60,Math.min(60,e.deltaY))*(e.ctrlKey?.012:.004)))},{passive:!1}),document.addEventListener(`gesturestart`,e=>e.preventDefault());var TN=new Set;addEventListener(`keydown`,e=>{if(e.target.tagName===`INPUT`||e.metaKey||e.ctrlKey)return;let t=pN,n=e.key.toLowerCase();if(TN.add(n),!mN||!t?.state||e.repeat)return;let r=t.state.p[t.me],i=$.sel,a=i&&i.t!==`wild`?i.id:0,o=r.tw.find(e=>e.id===a)??r.bench.find(e=>e.id===a);if(n===`1`)fN.goHome(t.me);else if(n===`2`)fN.goWilds();else if(n===` `)e.preventDefault(),t.cmd(`ready`);else if(n===`escape`){let e=document.querySelector(`.veil:not(.over):not(.lost)`);e&&r.picked?e.remove():$.cancel()}else n===`enter`&&t.role!==`solo`?(e.preventDefault(),$.chat()):n===`f`&&o?t.cmd(`feed`,{id:a}):n===`g`&&o&&ae(o)?t.cmd(`ascend`,{id:a}):n===`m`&&o&&`c`in o?($.placing={id:a,move:!0},$.update()):n===`t`&&o&&`mode`in o?t.cmd(`mode`,{id:a,m:(o.mode+1)%4}):n===`p`&&t.role!==`client`&&t.setPaused(!t.paused)}),addEventListener(`keyup`,e=>TN.delete(e.key.toLowerCase())),addEventListener(`blur`,()=>TN.clear()),document.addEventListener(`visibilitychange`,async()=>{if(!document.hidden&&mN)try{hN=await navigator.wakeLock?.request(`screen`)}catch{}});var EN=performance.now(),eP=0,tP=0,nP=0;function rP(e){requestAnimationFrame(rP);let t=(e-EN)/1e3,n=Math.min(.05,t);EN=e;let r=mN?pN:null,i=r?.state??null,a=e/1e3;if(i){let e=fN.dist*.85*n,t=(e,t)=>TN.has(e)||TN.has(t)?1:0;if(fN.pan((t(`d`,`arrowright`)-t(`a`,`arrowleft`))*e,(t(`s`,`arrowdown`)-t(`w`,`arrowup`))*e),fN.yaw+=(t(`q`,`q`)-t(`e`,`e`))*n*1.8,$.placing){let e=i.p[r.me],t=e.bench.find(e=>e.id===$.placing.id)??e.tw.find(e=>e.id===$.placing.id);fN.placing=t?{id:t.id,sp:t.sp,st:t.st}:null}else fN.placing=null;(eP+=n)>.12&&(eP=0,$.update())}else fN.placing=null,fN.orbit(a);if(fN.frame(i,i&&!r.paused?Math.min(1,(performance.now()-r.lastTick)/(50/r.speed)):1,n,a),mN&&t<.5&&!document.hidden&&(nP++,t>.036&&tP++,nP>=240)){let e=+(localStorage.getItem(`gk-quality`)??2);tP>170&&e>0&&(fN.setQuality(e-1),$.toast(`Graphics eased to keep things smooth`)),nP=tP=0}}fN.build(3,0,0),$.title(),requestAnimationFrame(rP);var iP=/join=([\w-]+)/.exec(location.hash);iP&&o0(iP[1]).length===6&&gN(`client`,o0(iP[1]));