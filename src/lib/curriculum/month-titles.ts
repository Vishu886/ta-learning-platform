/** Thematic titles for the 12-month / 52-week TA study year. */
export const MONTH_TITLES: Record<number, string> = {
  1: "Foundations & Engine Literacy",
  2: "Unity Pipelines & Shading Start",
  3: "Shaders & Shader Graph Deep Dive",
  4: "HLSL, Lighting & Look-dev",
  5: "VFX Graph, Particles & Polish",
  6: "Optimization, Profiling & Tools",
  7: "Editor Scripting, Python & C#",
  8: "Git, Build & Asset Pipelines",
  9: "Procedural & Houdini for Games",
  10: "Unreal, Niagara & Materials",
  11: "PCG, Portfolio Case Studies",
  12: "Interview Prep & Ship Mentality",
};

export function monthTitle(month: number): string {
  return MONTH_TITLES[month] ?? `Month ${month}`;
}
