import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{B as t,z as n}from"./iframe-BkAkuYwt.js";import{n as r,t as i}from"./NavbarContent-CCG1uWhK.js";var a;function o(){return(o=e((()=>{a={onSettings:()=>console.log(`onSettings`)}})))()}var s,c,l,u,d,f,p,m;function h(){return(h=e((()=>{n(),r(),o(),t(),{expect:s}=__STORYBOOK_MODULE_TEST__,c={component:i,title:`Navigation/Navbar Content`,parameters:{layout:`fullscreen`}},l={...a},u={args:l},d={args:l,parameters:{viewport:{value:`full`}}},f={args:l,globals:{viewport:{value:`iphonex`}}},p={args:l,play:async({canvas:e})=>{let t=e.getByTestId(`home-page__settings-button`);await s(t).toBeInTheDocument()}},m=[`Responsive`,`Desktop`,`Phone`,`Interaction`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: defaultArgs,
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: defaultArgs,
  parameters: { viewport: { value: "full" } },
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: defaultArgs,
  globals: { viewport: { value: "iphonex" } },
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: defaultArgs,
  play: async ({ canvas }) => {
    const settingsButton = canvas.getByTestId("home-page__settings-button");
    await expect(settingsButton).toBeInTheDocument();
  },
}`,...p.parameters?.docs?.source}}}})))()}h();export{d as Desktop,p as Interaction,f as Phone,u as Responsive,m as __namedExportsOrder,c as default};