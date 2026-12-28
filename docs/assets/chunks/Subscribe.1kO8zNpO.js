import{af as n,_ as p,o as f,c as w,j as t,a as b,E as g,k as m,a0 as v,F as k,p as h}from"./framework.CZuWiAtW.js";const N="/avatar.webp",C="/wechat.png";/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const I=a=>a.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase();/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var r={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _=({size:a,strokeWidth:o=2,absoluteStrokeWidth:s,color:e,iconNode:l,name:d,class:M,...u},{slots:i})=>n("svg",{...r,width:a||r.width,height:a||r.height,stroke:e||r.stroke,"stroke-width":s?Number(o)*24/Number(a):o,class:["lucide",`lucide-${I(d??"icon")}`],...u},[...l.map(c=>n(...c)),...i.default?[i.default()]:[]]);/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const x=(a,o)=>(s,{slots:e})=>n(_,{...s,iconNode:o,name:a},e);/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const A=x("XIcon",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]),Z={class:"popup"},$={__name:"Subscribe",setup(a){const o=h(null);return(s,e)=>(f(),w(k,null,[t("button",{class:"action follow",onClick:e[0]||(e[0]=l=>o.value.showModal())},[...e[3]||(e[3]=[t("svg",{width:"21",height:"21",viewBox:"0 0 24 24",fill:"currentColor","aria-hidden":"true"},[t("path",{"fill-rule":"evenodd",d:"M9 3C4.3 3 1 6 1 9.7c0 2.1 1.1 3.8 3.2 5.2l-.8 2.6 3-1.5c.9.3 1.7.4 2.6.4-.2-.5-.3-1.2-.3-1.9 0-4 3.7-7 8-7C15.6 4.9 12.5 3 9 3ZM5 8a1.1 1.1 0 1 0 2.2 0A1.1 1.1 0 1 0 5 8Zm5.6 0a1.1 1.1 0 1 0 2.2 0 1.1 1.1 0 1 0-2.2 0Z"}),t("path",{"fill-rule":"evenodd",d:"M16.5 8.8c-3.8 0-6.6 2.4-6.6 5.6s2.8 5.6 6.6 5.6c.8 0 1.5-.1 2.2-.3l2.6 1.3-.6-2.3c1.5-1 2.4-2.5 2.4-4.3 0-3.2-2.9-5.6-6.6-5.6Zm-3.2 4.1a.9.9 0 1 0 1.8 0 .9.9 0 1 0-1.8 0Zm4.5 0a.9.9 0 1 0 1.8 0 .9.9 0 1 0-1.8 0Z"})],-1),b(" 关注公众号 ",-1)])]),t("dialog",{ref_key:"dialog",ref:o,"aria-label":"关注大鱼AI研究室",onClick:e[2]||(e[2]=v(l=>o.value.close(),["self"]))},[t("div",Z,[t("button",{class:"close","aria-label":"关闭",onClick:e[1]||(e[1]=l=>o.value.close())},[g(m(A))]),e[4]||(e[4]=t("strong",null,"大鱼AI研究室",-1)),e[5]||(e[5]=t("p",null,"微信扫码关注，或在微信搜一搜中输入「大鱼AI研究室」",-1)),e[6]||(e[6]=t("a",{href:"/wechat.png",target:"_blank",rel:"noopener"},[t("img",{src:C,alt:"大鱼AI研究室公众号二维码，点击查看原图",width:"1816",height:"624"})],-1))])],512)],64))}},y=p($,[["__scopeId","data-v-fb99b3df"]]);export{y as S,N as _,x as c};
