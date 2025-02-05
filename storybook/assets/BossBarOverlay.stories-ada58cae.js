import{a as o,j as r}from"./jsx-runtime-37f7df21.js";import{r as t}from"./index-f1f2c4b1.js";import{M as x}from"./MessageFormattedString-b6cc5897.js";import"./MessageFormatted-c154ecd7.js";import"./simpleUtils-f26d34af.js";import"./Button-c4739a1f.js";import"./SharedHudVars-63c800bd.js";import"./PixelartIcon-62975882.js";import"./vanilla-66a0fdf5.js";import"./chatUtils-bdbbb04a.js";const n=["pink","blue","red","green","yellow","purple","white"],i=[0,6,10,12,20],S=({bar:e})=>{const[m,p]=t.useState({}),[y,u]=t.useState({}),[_,f]=t.useState({}),[g,h]=t.useState({}),[v,B]=t.useState({});return t.useEffect(()=>{p(e._title??e.title),u(s=>({...s,backgroundPositionY:`-${n.indexOf(e._color)*10}px`})),f(s=>({...s,width:`${e._health*100}%`,backgroundPositionY:`-${n.indexOf(e._color)*10+5}px`})),h(s=>({...s,backgroundPositionY:`-${i.indexOf(e._dividers)*10+70}px`})),B(s=>({...s,width:`${e._health*100}%`,backgroundPositionY:`-${i.indexOf(e._dividers)*10+75}px`}))},[e]),o("div",{className:"bossbar-container",children:[r("div",{className:"bossbar-title",children:r(x,{message:m})}),o("div",{className:"bossbar",style:y,children:[r("div",{className:"fill",style:_}),r("div",{className:"fill",style:g}),r("div",{className:"fill",style:v})]})]})};try{BossBarOverlay.displayName="BossBarOverlay",BossBarOverlay.__docgenInfo={description:"",displayName:"BossBarOverlay",props:{bar:{defaultValue:null,description:"",name:"bar",required:!0,type:{name:"BossBarType"}}}}}catch{}const Y={component:S},a={args:{bar:{entityUUID:"uuid",title:{text:"Boss",translate:"test"},health:100,dividers:2,color:"red",shouldDarkenSky:!1,isDragonBar:!1,createFog:!1,shouldCreateFog:!1,_title:{text:"Boss",translate:"entity.minecraft.ender_dragon"},_color:"red",_dividers:2,_health:100}}};var l,d,c;a.parameters={...a.parameters,docs:{...(l=a.parameters)==null?void 0:l.docs,source:{originalSource:`{
  args: {
    bar: {
      entityUUID: 'uuid',
      title: ({
        text: 'Boss',
        translate: 'test'
      } as ChatMessage & {
        text: string;
        translate: string;
      }),
      health: 100,
      dividers: 2,
      color: 'red',
      shouldDarkenSky: false,
      isDragonBar: false,
      createFog: false,
      shouldCreateFog: false,
      _title: {
        text: 'Boss',
        translate: 'entity.minecraft.ender_dragon'
      },
      _color: 'red',
      _dividers: 2,
      _health: 100
    }
  }
}`,...(c=(d=a.parameters)==null?void 0:d.docs)==null?void 0:c.source}}};const j=["Primary"];export{a as Primary,j as __namedExportsOrder,Y as default};
//# sourceMappingURL=BossBarOverlay.stories-ada58cae.js.map
