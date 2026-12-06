import csharpSvg from "devicon/icons/csharp/csharp-plain.svg?raw";
import javaSvg from "devicon/icons/java/java-plain.svg?raw";
import {
  siAstro,
  siGradle,
  siKotlin,
  siMongodb,
  siRust,
  siSass,
  siTypescript,
  siTypst,
  type SimpleIcon,
} from "simple-icons";

type StackIcon = { path: string; viewBox: string };
export type StackItem = { name: string; icon: StackIcon };

const simpleIcon = ({ path }: SimpleIcon): StackIcon => ({ path, viewBox: "0 0 24 24" });
// Simple Icons dropped the Java and C# marks over trademark requests
const devicon = (svg: string): StackIcon => ({
  path: svg.match(/ d="([^"]+)"/u)![1],
  viewBox: "0 0 128 128",
});

export const typescript = { name: "TypeScript", icon: simpleIcon(siTypescript) };
export const astro = { name: "Astro", icon: simpleIcon(siAstro) };
export const scss = { name: "SCSS", icon: simpleIcon(siSass) };
export const java = { name: "Java", icon: devicon(javaSvg) };
export const csharp = { name: "C#", icon: devicon(csharpSvg) };
export const kotlin = { name: "Kotlin", icon: simpleIcon(siKotlin) };
export const mongodb = { name: "MongoDB", icon: simpleIcon(siMongodb) };
export const gradle = { name: "Gradle", icon: simpleIcon(siGradle) };
export const typst = { name: "Typst", icon: simpleIcon(siTypst) };
export const rust = { name: "Rust", icon: simpleIcon(siRust) };
