import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{B as t,R as n,a as r,z as i}from"./iframe-JQ_UFrTd.js";import{n as a,t as o}from"./PianoKeyboard-CTFRywpa.js";var s,c,l,u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E;function D(){return(D=e((()=>{i(),s=n(),a(),c=r(),t(),{expect:l}=__STORYBOOK_MODULE_TEST__,u={component:o,title:`Input/Piano Keyboard`,tags:[`autodocs`],args:{onKeyPress:()=>{}},parameters:{layout:`padded`}},d={onKeyPress:()=>{}},f={},p={args:{highlightedKey:`C4`}},m={args:{highlightedKey:`F#4`}},h={args:{highlightedKey:`A5`}},g={parameters:{viewport:{value:`full`}}},_={globals:{viewport:{value:`iphonex`}}},v={args:{highlightedKey:`G4`},globals:{viewport:{value:`iphonex`}}},y={args:d,play:async({canvas:e})=>{await l(e.getByRole(`group`,{name:`Piano keyboard`})).toBeInTheDocument();let t=e.getAllByRole(`button`);await l(t).toHaveLength(24)}},b={render:()=>{let[e,t]=(0,s.useState)(null);return(0,c.jsxs)(`div`,{children:[(0,c.jsx)(o,{...d,onKeyPress:e=>t(e.label)}),(0,c.jsx)(`div`,{"data-testid":`piano-keyboard__result`,children:e??`none`})]})},play:async({canvas:e,userEvent:t})=>{await t.click(e.getByTestId(`piano-keyboard__key-c4`)),await l(e.getByTestId(`piano-keyboard__result`)).toHaveTextContent(`C4`)}},x={render:()=>{let[e,t]=(0,s.useState)(null);return(0,c.jsxs)(`div`,{children:[(0,c.jsx)(o,{...d,onKeyPress:e=>t(e.label)}),(0,c.jsx)(`div`,{"data-testid":`piano-keyboard__result`,children:e??`none`})]})},play:async({canvas:e,userEvent:t})=>{await t.click(e.getByTestId(`piano-keyboard__key-fsharp4`)),await l(e.getByTestId(`piano-keyboard__result`)).toHaveTextContent(`F#4`)}},S={render:()=>{let[e,t]=(0,s.useState)(null);return(0,c.jsxs)(`div`,{children:[(0,c.jsx)(o,{...d,onKeyPress:e=>t(`${e.note}|${e.octave}|${e.isBlack?`black`:`white`}`)}),(0,c.jsx)(`div`,{"data-testid":`piano-keyboard__result`,children:e??`none`})]})},play:async({canvas:e,userEvent:t})=>{await t.click(e.getByTestId(`piano-keyboard__key-asharp5`)),await l(e.getByTestId(`piano-keyboard__result`)).toHaveTextContent(`A#|5|black`)}},C={args:{...d,highlightedKey:`C4`},play:async({canvas:e})=>{await l(e.getByTestId(`piano-keyboard__key-c4`)).toHaveAttribute(`data-highlighted`),await l(e.getByTestId(`piano-keyboard__key-d4`)).not.toHaveAttribute(`data-highlighted`),await l(e.getByTestId(`piano-keyboard__key-fsharp4`)).not.toHaveAttribute(`data-highlighted`)}},w={args:{...d,highlightedKey:`F#4`},play:async({canvas:e})=>{await l(e.getByTestId(`piano-keyboard__key-fsharp4`)).toHaveAttribute(`data-highlighted`),await l(e.getByTestId(`piano-keyboard__key-c4`)).not.toHaveAttribute(`data-highlighted`)}},T={render:()=>{let[e,t]=(0,s.useState)([]);return(0,c.jsxs)(`div`,{children:[(0,c.jsx)(o,{...d,onKeyPress:e=>t(t=>[...t,e.label])}),(0,c.jsx)(`div`,{"data-testid":`piano-keyboard__result`,children:e.join(`,`)||`none`})]})},play:async({canvas:e,userEvent:t})=>{await t.click(e.getByTestId(`piano-keyboard__key-c4`)),await t.click(e.getByTestId(`piano-keyboard__key-e4`)),await t.click(e.getByTestId(`piano-keyboard__key-g4`)),await l(e.getByTestId(`piano-keyboard__result`)).toHaveTextContent(`C4,E4,G4`)}},E=[`Default`,`HighlightedWhiteKey`,`HighlightedBlackKey`,`HighlightedUpperOctave`,`Desktop`,`Phone`,`PhoneHighlighted`,`KeyboardRenders`,`PressWhiteKey`,`PressBlackKey`,`PressKeyReturnsNoteData`,`HighlightedKeyMarked`,`HighlightedBlackKeyMarked`,`MultipleKeyPresses`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: { highlightedKey: "C4" },
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: { highlightedKey: "F#4" },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: { highlightedKey: "A5" },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  parameters: { viewport: { value: "full" } },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  globals: { viewport: { value: "iphonex" } },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: { highlightedKey: "G4" },
  globals: { viewport: { value: "iphonex" } },
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: defaultArgs,
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("group", { name: "Piano keyboard" })).toBeInTheDocument();

    // 2 octaves = 14 white keys + 10 black keys = 24 buttons total
    const allKeys = canvas.getAllByRole("button");
    await expect(allKeys).toHaveLength(24);
  },
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () => {
    const [lastKey, setLastKey] = useState<string | null>(null);
    return (
      <div>
        <Component {...defaultArgs} onKeyPress={(key) => setLastKey(key.label)} />
        <div data-testid="piano-keyboard__result">{lastKey ?? "none"}</div>
      </div>
    );
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByTestId("piano-keyboard__key-c4"));
    await expect(canvas.getByTestId("piano-keyboard__result")).toHaveTextContent("C4");
  },
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () => {
    const [lastKey, setLastKey] = useState<string | null>(null);
    return (
      <div>
        <Component {...defaultArgs} onKeyPress={(key) => setLastKey(key.label)} />
        <div data-testid="piano-keyboard__result">{lastKey ?? "none"}</div>
      </div>
    );
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByTestId("piano-keyboard__key-fsharp4"));
    await expect(canvas.getByTestId("piano-keyboard__result")).toHaveTextContent("F#4");
  },
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: () => {
    const [result, setResult] = useState<string | null>(null);
    return (
      <div>
        <Component
          {...defaultArgs}
          onKeyPress={(key) => setResult(\`\${key.note}|\${key.octave}|\${key.isBlack ? "black" : "white"}\`)}
        />
        <div data-testid="piano-keyboard__result">{result ?? "none"}</div>
      </div>
    );
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByTestId("piano-keyboard__key-asharp5"));
    await expect(canvas.getByTestId("piano-keyboard__result")).toHaveTextContent("A#|5|black");
  },
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: { ...defaultArgs, highlightedKey: "C4" },
  play: async ({ canvas }) => {
    await expect(canvas.getByTestId("piano-keyboard__key-c4")).toHaveAttribute("data-highlighted");
    await expect(canvas.getByTestId("piano-keyboard__key-d4")).not.toHaveAttribute("data-highlighted");
    await expect(canvas.getByTestId("piano-keyboard__key-fsharp4")).not.toHaveAttribute("data-highlighted");
  },
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: { ...defaultArgs, highlightedKey: "F#4" },
  play: async ({ canvas }) => {
    await expect(canvas.getByTestId("piano-keyboard__key-fsharp4")).toHaveAttribute("data-highlighted");
    await expect(canvas.getByTestId("piano-keyboard__key-c4")).not.toHaveAttribute("data-highlighted");
  },
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: () => {
    const [keys, setKeys] = useState<string[]>([]);
    return (
      <div>
        <Component {...defaultArgs} onKeyPress={(key) => setKeys((prev) => [...prev, key.label])} />
        <div data-testid="piano-keyboard__result">{keys.join(",") || "none"}</div>
      </div>
    );
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByTestId("piano-keyboard__key-c4"));
    await userEvent.click(canvas.getByTestId("piano-keyboard__key-e4"));
    await userEvent.click(canvas.getByTestId("piano-keyboard__key-g4"));
    await expect(canvas.getByTestId("piano-keyboard__result")).toHaveTextContent("C4,E4,G4");
  },
}`,...T.parameters?.docs?.source}}}})))()}D();export{f as Default,g as Desktop,m as HighlightedBlackKey,w as HighlightedBlackKeyMarked,C as HighlightedKeyMarked,h as HighlightedUpperOctave,p as HighlightedWhiteKey,y as KeyboardRenders,T as MultipleKeyPresses,_ as Phone,v as PhoneHighlighted,x as PressBlackKey,S as PressKeyReturnsNoteData,b as PressWhiteKey,E as __namedExportsOrder,u as default};