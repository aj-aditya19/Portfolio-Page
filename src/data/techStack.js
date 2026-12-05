import {
  siReact,
  siJavascript,
  siHtml5,
  siCss,
  siFlutter,
  siDart,
  siNodedotjs,
  siExpress,
  siSocketdotio,
  siMongodb,
  siPostgresql,
  siDocker,
  siGit,
  siGithub,
  siPython,
  siCplusplus,
  siFirebase,
  siPostman,
  siFigma,
  siJsonwebtokens,
} from "simple-icons";

function icon(si, overrideHex) {
  return { name: si.title, path: si.path, hex: overrideHex || `#${si.hex}` };
}

export const TECH_STACK = [
  {
    category: "Frontend",
    items: [
      { ...icon(siReact) },
      { ...icon(siJavascript) },
      { ...icon(siHtml5) },
      { ...icon(siCss, "#2563EB") },
      { ...icon(siFlutter) },
      { ...icon(siDart) },
    ],
  },
  {
    category: "Backend",
    items: [
      { ...icon(siNodedotjs) },
      { ...icon(siExpress, "#8B5CF6") },
      { ...icon(siSocketdotio, "#06B6D4") },
      { ...icon(siJsonwebtokens, "#D63AFF") },
    ],
  },
  {
    category: "Data & Infra",
    items: [
      { ...icon(siMongodb) },
      { ...icon(siPostgresql) },
      { ...icon(siDocker) },
      { ...icon(siFirebase) },
      { ...icon(siGit) },
      { ...icon(siGithub, "#94A3B8") },
    ],
  },
  {
    category: "Exploring & Tools",
    items: [
      { ...icon(siPython) },
      { ...icon(siCplusplus) },
      { ...icon(siPostman) },
      { ...icon(siFigma) },
    ],
  },
];
