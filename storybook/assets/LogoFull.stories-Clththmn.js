import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{B as t,z as n}from"./iframe-BkAkuYwt.js";import{n as r,t as i}from"./LogoFull-0_0uxBNt.js";var a,o,s,c,l,u;function d(){return(d=e((()=>{n(),r(),t(),{expect:a}=__STORYBOOK_MODULE_TEST__,o={component:i,title:`Shared/Branding/Logo/Full`,tags:[`autodocs`]},s={args:{appName:`Note Trainer`,size:`small`},play:async({canvas:e})=>{await a(e.getByText(`Note Trainer`)).toBeInTheDocument()}},c={args:{appName:`Note Trainer`,size:`medium`},play:async({canvas:e})=>{await a(e.getByText(`Note Trainer`)).toBeInTheDocument()}},l={args:{appName:`Note Trainer`,size:`large`},play:async({canvas:e})=>{await a(e.getByText(`Note Trainer`)).toBeInTheDocument()}},u=[`FullSmall`,`FullMedium`,`FullLarge`],s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    appName: "Note Trainer",
    size: "small",
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByText("Note Trainer")).toBeInTheDocument();
  },
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    appName: "Note Trainer",
    size: "medium",
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByText("Note Trainer")).toBeInTheDocument();
  },
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    appName: "Note Trainer",
    size: "large",
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByText("Note Trainer")).toBeInTheDocument();
  },
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as FullLarge,c as FullMedium,s as FullSmall,u as __namedExportsOrder,o as default};