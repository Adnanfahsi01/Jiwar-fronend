import{c,a as m,j as s}from"./index-9mXKd1NM.js";import{C as x}from"./Card-BaDZCAjC.js";import{B as d}from"./Button-BZ6j34um.js";/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const o=c("MapPin",[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",key:"1r0f0z"}],["circle",{cx:"12",cy:"10",r:"3",key:"ilqhr7"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const p=c("Star",[["path",{d:"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",key:"r04s7s"}]]),f=({shop:a,onSelect:e,onReserve:i})=>{var t,l;const{t:r}=m();return s.jsxs(x,{className:"cursor-pointer",onClick:()=>e==null?void 0:e(a),children:[s.jsxs("div",{className:"flex items-start justify-between gap-3",children:[s.jsxs("div",{children:[s.jsx("h3",{className:"font-semibold",children:a.name}),s.jsx("p",{className:"mt-1 text-sm text-slate-500",children:a.category}),s.jsx("p",{className:"mt-2 line-clamp-2 text-sm text-slate-600",children:a.description})]}),s.jsxs("div",{className:"rounded-xl bg-amber-50 px-2 py-1 text-xs font-semibold text-amber-700",children:[s.jsx(p,{className:"mr-1 inline h-3 w-3"}),a.rating||"-"]})]}),s.jsxs("div",{className:"mt-3 flex items-center justify-between",children:[s.jsxs("span",{className:"text-xs text-slate-500",children:[s.jsx(o,{className:"mr-1 inline h-3.5 w-3.5"})," ",((l=(t=a.distanceKm)==null?void 0:t.toFixed)==null?void 0:l.call(t,1))||"0.0"," ",r("units.km")]}),s.jsx(d,{className:"px-3 py-1.5 text-xs",onClick:n=>{n.stopPropagation(),i==null||i(a)},children:r("actions.reserve")})]})]})};export{f as S};
