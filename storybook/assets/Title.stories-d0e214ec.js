import{a as f,j as t}from"./jsx-runtime-37f7df21.js";import{r as o}from"./index-f1f2c4b1.js";import{M as s}from"./MessageFormattedString-b6cc5897.js";import{T as y}from"./Transition-5961c1f0.js";import"./MessageFormatted-c154ecd7.js";import"./simpleUtils-f26d34af.js";import"./Button-c4739a1f.js";import"./SharedHudVars-63c800bd.js";import"./PixelartIcon-62975882.js";import"./vanilla-66a0fdf5.js";import"./chatUtils-bdbbb04a.js";import"./objectWithoutPropertiesLoose-db2ce8fb.js";import"./inheritsLoose-d541526f.js";import"./setPrototypeOf-0bb37fbe.js";import"./index-c74c9f7f.js";const i=({title:u,subtitle:E,actionBar:h,transitionTimes:e,openTitle:n=!1,openActionBar:l=!1})=>{const[O,_]=o.useState(!1),[S,d]=o.useState(!0),c=500,p=1e3,v={opacity:1,transition:`${e.fadeIn}ms ease-in-out all`},N={opacity:0,transition:`${e.fadeOut}ms ease-in-out all`},m={entering:v,entered:{opacity:1},exiting:N,exited:{opacity:0}};return o.useEffect(()=>{!O&&(n||l)&&_(!0)},[n,l]),f("div",{className:"title-container",children:[t(y,{in:n,timeout:{enter:(e==null?void 0:e.fadeIn)??c,exit:(e==null?void 0:e.fadeOut)??p},mountOnEnter:!0,unmountOnExit:!0,enter:S,onExiting:()=>{d(a=>!1)},onExited:()=>{d(a=>!0)},children:a=>f("div",{style:{...m[a]},children:[t("h1",{className:"message-title",children:t(s,{message:u})}),t("h4",{className:"message-subtitle",children:t(s,{message:E})})]})}),t(y,{in:l,timeout:{enter:(e==null?void 0:e.fadeIn)??c,exit:(e==null?void 0:e.fadeOut)??p},mountOnEnter:!0,unmountOnExit:!0,children:a=>t("div",{style:{...m[a]},children:t("div",{className:"action-bar",children:t(s,{message:h})})})})]})};try{i.displayName="Title",i.__docgenInfo={description:"",displayName:"Title",props:{title:{defaultValue:null,description:"",name:"title",required:!0,type:{name:"string | Record<string, any>"}},subtitle:{defaultValue:null,description:"",name:"subtitle",required:!0,type:{name:"string | Record<string, any>"}},actionBar:{defaultValue:null,description:"",name:"actionBar",required:!0,type:{name:"string | Record<string, any>"}},transitionTimes:{defaultValue:null,description:"",name:"transitionTimes",required:!0,type:{name:"AnimationTimes"}},openTitle:{defaultValue:{value:"false"},description:"",name:"openTitle",required:!1,type:{name:"boolean"}},openActionBar:{defaultValue:{value:"false"},description:"",name:"openActionBar",required:!1,type:{name:"boolean"}}}}}catch{}const C={component:i},r={args:{openTitle:!1,openActionBar:!1,title:{text:"New title"},subtitle:{text:"Subtitle"},actionBar:{text:"Action bar text"},transitionTimes:{fadeIn:500,stay:3500,fadeOut:1e3}}};var x,g,b;r.parameters={...r.parameters,docs:{...(x=r.parameters)==null?void 0:x.docs,source:{originalSource:`{
  args: {
    openTitle: false,
    openActionBar: false,
    title: {
      text: 'New title'
    },
    subtitle: {
      text: 'Subtitle'
    },
    actionBar: {
      text: 'Action bar text'
    },
    transitionTimes: {
      fadeIn: 500,
      stay: 3500,
      fadeOut: 1000
    }
  }
}`,...(b=(g=r.parameters)==null?void 0:g.docs)==null?void 0:b.source}}};const D=["Primary"];export{r as Primary,D as __namedExportsOrder,C as default};
//# sourceMappingURL=Title.stories-d0e214ec.js.map
