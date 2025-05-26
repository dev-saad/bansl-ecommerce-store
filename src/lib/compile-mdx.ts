import { compile } from "@mdx-js/mdx";
import * as runtime from "react/jsx-runtime";

export async function compileMDX(source: string) {
 const compiled = await compile(source, {
  outputFormat: "function-body",
  jsxImportSource: "react",
 });

 // compiled.value is a string of JS code
 // You need to turn this string into a component

 const fn = new Function(
  "React",
  ...Object.keys(runtime),
  `${compiled.value}; return MDXContent;`
 );
 const MDXComponent = fn({ ...runtime });

 return MDXComponent;
}
