var a;const e=new URLSearchParams(((a=window.location)==null?void 0:a.search)??""),n=new Proxy({},{get(t,r){return typeof r!="string"?null:e.get(r)}}),s=new Proxy({},{get(t,r){return typeof r!="string"?null:e.getAll(r)}});globalThis.debugQueryParams=Object.fromEntries(e.entries());export{n as a,s as b};
//# sourceMappingURL=appParams-47edd54b.js.map
