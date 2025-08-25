
/**
 * 由 Fantastic-admin 提供技术支持
 * Powered by Fantastic-admin
 * https://fantastic-admin.github.io
 */

import{d as f,T as m,r as g,c as o,e as a,U as u,V as b,i as s,z as n,g as h,W as r,f as v,_,h as y,t as k}from"./index-DxYxDPsD.js";const C={key:0,class:"title-container border-b-1 border-b-[var(--g-bg)] border-b-solid px-5 py-4 transition-border-color-300"},S={class:"main-container p-5"},B=f({name:"PageMain",__name:"index",props:{title:{default:""},collaspe:{type:Boolean,default:!1},height:{default:""}},setup(l){const i=l,c=!!m().title,t=g(i.collaspe);function p(){t.value=!1}return(e,x)=>{const d=_;return a(),o("div",{class:b(["page-main relative m-4 flex flex-col bg-[var(--g-container-bg)] transition-background-color-300",{"of-hidden":s(t)}]),style:u({height:s(t)?e.height:""})},[c||e.title?(a(),o("div",C,[r(e.$slots,"title",{},()=>[y(k(e.title),1)])])):n("",!0),h("div",S,[r(e.$slots,"default")]),s(t)?(a(),o("div",{key:1,class:"collaspe absolute bottom-0 w-full cursor-pointer from-transparent to-[var(--g-container-bg)] bg-gradient-to-b pb-2 pt-10 text-center",onClick:p},[v(d,{name:"i-ep:arrow-down",class:"text-xl op-30 transition-opacity hover-op-100"})])):n("",!0)],6)}}});export{B as _};
