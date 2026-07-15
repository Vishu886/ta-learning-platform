import type { LessonBlock } from "./types";

export type MentorQuizItem = LessonBlock["quiz"][number];

/**
 * Real multiple-choice checks for mentor lessons (replaces generic stubs).
 * Paraphrased ideas; citations only appear in explanations where helpful.
 */
export const mentorQuizOverrides: Record<string, MentorQuizItem[]> = {
  "lesson-rendering": [
    {
      q: "Typical high-level render order for a frame?",
      options: [
        "Post → opaque → shadows → UI",
        "Culling → shadows → opaque → sky → transparent → post",
        "Particles only → audio → physics",
        "Bake lightmaps every frame first",
      ],
      answer: "Culling → shadows → opaque → sky → transparent → post",
      explain:
        "Knowing the stations helps you guess where cost and sorting problems live.",
    },
    {
      q: "Forward vs deferred in one line?",
      options: [
        "They are identical on all platforms",
        "Forward shades during object draws; deferred lights from a G-buffer later",
        "Deferred never uses textures",
        "Forward cannot cast shadows",
      ],
      answer:
        "Forward shades during object draws; deferred lights from a G-buffer later",
      explain: "Many lights love deferred; bandwidth/MSAA and mobile costs differ.",
    },
    {
      q: "Best first question when something is expensive?",
      options: [
        "Delete all textures",
        "Is the bottleneck CPU submit, vertex, pixel fill, or bandwidth?",
        "Add more bloom",
        "Disable version control",
      ],
      answer: "Is the bottleneck CPU submit, vertex, pixel fill, or bandwidth?",
      explain: "Pick the lever that matches the measured bottleneck.",
    },
    {
      q: "Overdraw hurts most with?",
      options: [
        "Static occlusion only",
        "Layered transparent VFX/UI writing the same pixels",
        "Named materials",
        "Power-of-two textures",
      ],
      answer: "Layered transparent VFX/UI writing the same pixels",
      explain: "Fill-rate platforms pay per overlapping fragment.",
    },
    {
      q: "Frame Debugger / RenderDoc help TAs do what?",
      options: [
        "Replace playtesting",
        "Inspect draws, passes, and state to find surprise cost",
        "Author music stems",
        "Bake navigation only",
      ],
      answer: "Inspect draws, passes, and state to find surprise cost",
      explain: "Captures turn opinions into evidence.",
    },
  ],
  "lesson-shaders": [
    {
      q: "Vertex shader primary job?",
      options: [
        "Pick particle sounds",
        "Transform vertices and pass varyings toward the pixel stage",
        "Compress ZIP files",
        "Write git hooks",
      ],
      answer: "Transform vertices and pass varyings toward the pixel stage",
      explain: "Fragment stage then decides colors (and more).",
    },
    {
      q: "Albedo maps should usually avoid?",
      options: [
        "Pure surface color",
        "Baked lighting/AO/spec already painted in",
        "sRGB for color",
        "Tilable detail",
      ],
      answer: "Baked lighting/AO/spec already painted in",
      explain: "Lit pipelines re-light; baked lighting double-darkens.",
    },
    {
      q: "Metallic PBR intuition?",
      options: [
        "Metals keep diffuse albedo; dielectrics tint specular only",
        "Metals tint specular with albedo and drop diffuse; dielectrics keep diffuse albedo",
        "Roughness is unused in games",
        "Metalness must always be 0.5",
      ],
      answer:
        "Metals tint specular with albedo and drop diffuse; dielectrics keep diffuse albedo",
      explain: "Wrong maps = plastic chrome or dead metals.",
    },
    {
      q: "Why control shader variants?",
      options: [
        "More variants always look better",
        "Each keyword permutation costs build time and memory",
        "Engines ban keywords",
        "Variants replace LODs",
      ],
      answer: "Each keyword permutation costs build time and memory",
      explain: "Strip and document real product features only.",
    },
    {
      q: "Alpha clip vs transparent?",
      options: [
        "Identical cost always",
        "Clip discards; transparent blends/sorts and often costs more fill",
        "Transparent never sorts",
        "Clip cannot make leaves",
      ],
      answer: "Clip discards; transparent blends/sorts and often costs more fill",
      explain: "Prefer clip when the look allows.",
    },
  ],
  "lesson-shader-graph": [
    {
      q: "Shader Graph target note?",
      options: [
        "Built-in and URP graphs freely swap forever",
        "Pick the correct SRP target; graphs are not freely interchangeable",
        "Graph ignores the pipeline asset",
        "Only HDRP can use Graph",
      ],
      answer: "Pick the correct SRP target; graphs are not freely interchangeable",
      explain: "Wrong target = pink/broken materials.",
    },
    {
      q: "Subgraph purpose?",
      options: [
        "Delete master materials",
        "Reusable node groups with defined inputs/outputs",
        "Force unique keywords",
        "Bake lightmaps",
      ],
      answer: "Reusable node groups with defined inputs/outputs",
      explain: "Consistency beats copy-paste nests.",
    },
    {
      q: "Custom Function node is for?",
      options: [
        "UI animations",
        "Calling HLSL when Graph cannot express the math cleanly",
        "Git LFS",
        "Audio DSP",
      ],
      answer: "Calling HLSL when Graph cannot express the math cleanly",
      explain: "Escape hatch — keep includes documented.",
    },
    {
      q: "Artist-facing Graph params should be?",
      options: [
        "Every internal float unbounded",
        "Curated with ranges, defaults, and clear names",
        "Hidden forever",
        "Randomized per frame",
      ],
      answer: "Curated with ranges, defaults, and clear names",
      explain: "Authorability with guardrails.",
    },
    {
      q: "First check when Graph looks broken in URP?",
      options: [
        "Reinstall the OS",
        "Pipeline asset, shader target/keywords, then Frame Debugger",
        "Disable mipmaps forever",
        "Delete Prefabs",
      ],
      answer: "Pipeline asset, shader target/keywords, then Frame Debugger",
      explain: "Context bugs impersonate shader bugs.",
    },
  ],
  "lesson-hlsl": [
    {
      q: "saturate(x) does?",
      options: ["Squares x", "Clamps to 0..1", "Converts to int", "Flips UV"],
      answer: "Clamps to 0..1",
      explain: "Common for lighting terms and masks.",
    },
    {
      q: "lerp(a,b,t) means?",
      options: [
        "a * b * t",
        "Linear blend: a + (b − a) × t",
        "Always returns b",
        "Matrix multiply",
      ],
      answer: "Linear blend: a + (b − a) × t",
      explain: "Everyday blend helper.",
    },
    {
      q: "Why normalize normals in the pixel shader?",
      options: [
        "For compression only",
        "Interpolated normals can denormalize; lighting needs unit length",
        "Unity forbids raw normals",
        "It disables shadows",
      ],
      answer: "Interpolated normals can denormalize; lighting needs unit length",
      explain: "Skipping this softens/wrong-lights curves.",
    },
    {
      q: "SV_POSITION meaning?",
      options: [
        "UV semantic only",
        "Clip-space position output for the rasterizer",
        "Audio buffer",
        "Bone index always",
      ],
      answer: "Clip-space position output for the rasterizer",
      explain: "Core vertex → raster path.",
    },
    {
      q: "Half precision risk on mobile?",
      options: [
        "Always safer than float",
        "Can band or break sensitive math; keep float for positions",
        "Removes overdraw",
        "Disables mipmaps",
      ],
      answer: "Can band or break sensitive math; keep float for positions",
      explain: "Precision bugs look like ‘shader is broken.’",
    },
  ],
  "lesson-vfx-graph": [
    {
      q: "VFX Graph tends to shine when?",
      options: [
        "You need tiny CPU particle counts only",
        "Large GPU-oriented effects with node authoring",
        "Baking lightmaps",
        "Writing git hooks",
      ],
      answer: "Large GPU-oriented effects with node authoring",
      explain: "Different tradeoffs than classic Shuriken.",
    },
    {
      q: "Primary VFX budget enemy?",
      options: [
        "Readable telegraph timing",
        "Transparent overdraw / fill rate",
        "Named materials",
        "Power-of-two flipbooks",
      ],
      answer: "Transparent overdraw / fill rate",
      explain: "Smaller cards and fewer layers help.",
    },
    {
      q: "Why expose capped particle counts per platform?",
      options: [
        "Makes FX look random",
        "Keeps mobile/console SKUs alive without separate art projects",
        "Removes atlases",
        "Disables sorting",
      ],
      answer: "Keeps mobile/console SKUs alive without separate art projects",
      explain: "Quality tiers need authorable budgets.",
    },
    {
      q: "Premultiplied alpha mismatch causes?",
      options: [
        "Faster FPS always",
        "Dark fringes / wrong blend edges on particles",
        "Better batching only",
        "Automatic LODs",
      ],
      answer: "Dark fringes / wrong blend edges on particles",
      explain: "Import + blend mode must agree.",
    },
    {
      q: "VFX supporting meaningful play means?",
      options: [
        "More sparks always",
        "Making action→outcome readable (hits, charges, telegraphs)",
        "Hiding gameplay feedback",
        "Ignoring design notes",
      ],
      answer: "Making action→outcome readable (hits, charges, telegraphs)",
      explain: "Juice serves literacy, not only spectacle. (Rules of Play — meaningful play)",
    },
  ],
  "lesson-particles": [
    {
      q: "Soft particles tradeoff?",
      options: [
        "Free quality with no cost",
        "Nicer depth intersections but extra samples and overdraw risk",
        "Removes the need for textures",
        "Only works offline",
      ],
      answer: "Nicer depth intersections but extra samples and overdraw risk",
      explain: "Disable on low SKUs when needed.",
    },
    {
      q: "Atlas/flipbook for particles helps?",
      options: [
        "Increase unique materials",
        "Share materials and reduce draws when authored well",
        "Force CPU simulation",
        "Bake GI",
      ],
      answer: "Share materials and reduce draws when authored well",
      explain: "Same batching cousin idea as sprite atlases.",
    },
    {
      q: "Sorting failure with transparency looks like?",
      options: [
        "Perfect roots",
        "Popping / wrong layer order on overlapping cards",
        "Faster shadows",
        "Automatic occlusion",
      ],
      answer: "Popping / wrong layer order on overlapping cards",
      explain: "Reduce layers, use clip, or rethink geometry.",
    },
    {
      q: "CPU Particle System vs VFX Graph pick factor?",
      options: [
        "Particle count, platform, and who authors",
        "Always Graph forever",
        "Always Shuriken forever",
        "Coin flip only",
      ],
      answer: "Particle count, platform, and who authors",
      explain: "Tools match production constraints.",
    },
    {
      q: "Distant FX optimization?",
      options: [
        "Spawn more layers",
        "Cull, LOD counts, or disable soft features at range",
        "Force Read/Write on textures",
        "Unique material per particle",
      ],
      answer: "Cull, LOD counts, or disable soft features at range",
      explain: "Distance policies are part of FX kits.",
    },
  ],
  "lesson-lighting": [
    {
      q: "Baked lighting best for?",
      options: [
        "Every moving spot light",
        "Static scenery lighting stored in lightmaps/probes",
        "Per-frame particle spawn",
        "Audio occlusion only",
      ],
      answer: "Static scenery lighting stored in lightmaps/probes",
      explain: "Realtime stays for dynamic needs.",
    },
    {
      q: "UV1 for lightmaps should be?",
      options: [
        "Heavily overlapping",
        "Unique/non-overlapping",
        "Missing always",
        "Identical to bone weights",
      ],
      answer: "Unique/non-overlapping",
      explain: "Overlaps bleed; missing UV1 breaks baking.",
    },
    {
      q: "Shadow cost levers include?",
      options: [
        "Cascade count, caster count, resolution, update frequency",
        "Albedo filename only",
        "Git branch names",
        "Font size",
      ],
      answer: "Cascade count, caster count, resolution, update frequency",
      explain: "Often cheaper than rewriting leaf shaders.",
    },
    {
      q: "Light/reflection probes help?",
      options: [
        "Dynamic objects sample environment lighting/reflections",
        "Delete LODs",
        "Compress audio",
        "Replace NavMesh",
      ],
      answer: "Dynamic objects sample environment lighting/reflections",
      explain: "Stops characters from looking detached from the room.",
    },
    {
      q: "Look-dev happens when?",
      options: [
        "After shipping only",
        "Early — lock visual language before mass production content",
        "Never; only final lighting",
        "Only in marketing trailers",
      ],
      answer: "Early — lock visual language before mass production content",
      explain: "Prevents repainting a thousand assets.",
    },
  ],
  "lesson-optimization": [
    {
      q: "First rule of optimization?",
      options: [
        "Change ten things at once",
        "Measure first, then change one variable",
        "Disable the profiler",
        "Add post effects until smooth",
      ],
      answer: "Measure first, then change one variable",
      explain: "Baseline → change → remeasure → document.",
    },
    {
      q: "Many unique materials tend to?",
      options: [
        "Improve batching",
        "Break batching/instancing and raise CPU set-pass cost",
        "Remove draw calls permanently",
        "Fix UV seams",
      ],
      answer: "Break batching/instancing and raise CPU set-pass cost",
      explain: "Shared masters/instances help.",
    },
    {
      q: "Texture memory tips?",
      options: [
        "Max size + compression + packing + streaming",
        "Disable mipmaps always and use 8k everywhere",
        "Duplicate every map",
        "Store masks as sRGB speculative color",
      ],
      answer: "Max size + compression + packing + streaming",
      explain: "VRAM is a production budget.",
    },
    {
      q: "Hitch vs sustained low FPS?",
      options: [
        "Same fix always",
        "Hitch = spike (streaming/PSO/GC); low FPS = sustained cost",
        "Hitches only from audio",
        "Low FPS only from UI text",
      ],
      answer: "Hitch = spike (streaming/PSO/GC); low FPS = sustained cost",
      explain: "Different diagnoses → different fixes.",
    },
    {
      q: "Portfolio optimization proof should include?",
      options: [
        "Feelings only",
        "Before/after metrics and captures plus visuals",
        "Secret unshared folders",
        "More bloom screenshots only",
      ],
      answer: "Before/after metrics and captures plus visuals",
      explain: "Hiring trusts measured impact.",
    },
  ],
  "lesson-profiling": [
    {
      q: "CPU-bound hint?",
      options: [
        "GPU busy ~100% and CPU wait",
        "GPU idle/waiting while FPS is low",
        "Disk full only",
        "Shader Graph open",
      ],
      answer: "GPU idle/waiting while FPS is low",
      explain: "Confirm with a profiler — hints are not verdicts.",
    },
    {
      q: "Unity Frame Debugger shows?",
      options: [
        "Only audio DSP",
        "Per-draw/pass sequence and state",
        "Only C# allocations",
        "Git blame",
      ],
      answer: "Per-draw/pass sequence and state",
      explain: "Great for batching and surprise passes.",
    },
    {
      q: "RenderDoc is mainly for?",
      options: [
        "Writing design docs",
        "API-level frame capture of draws/textures/shaders",
        "Photoshop filters",
        "Voice acting",
      ],
      answer: "API-level frame capture of draws/textures/shaders",
      explain: "Deep dive when engine views are not enough.",
    },
    {
      q: "Why avoid GetPixels every frame?",
      options: [
        "It improves batching",
        "GPU→CPU readback can stall the pipeline",
        "It unlocks Nanite",
        "It compresses ASTC",
      ],
      answer: "GPU→CPU readback can stall the pipeline",
      explain: "Prefer AsyncGPUReadback or avoid.",
    },
    {
      q: "Golden profiling loop?",
      options: [
        "Shotgun change everything",
        "Baseline → hypothesize → one change → remeasure → document",
        "Delete the capture",
        "Argue without numbers",
      ],
      answer: "Baseline → hypothesize → one change → remeasure → document",
      explain: "Protects look while cutting real cost.",
    },
  ],
  "lesson-editor-scripting": [
    {
      q: "AssetPostprocessor use?",
      options: [
        "Runtime gameplay AI",
        "Enforce import rules when assets land",
        "Replace physics",
        "Author Niagara only",
      ],
      answer: "Enforce import rules when assets land",
      explain: "Scale, normals, compression, naming — automatic.",
    },
    {
      q: "Why Editor folders / asmdefs?",
      options: [
        "Ship editor APIs into players",
        "Keep editor tools out of player builds",
        "Disable Prefabs",
        "Force unique materials",
      ],
      answer: "Keep editor tools out of player builds",
      explain: "Prevents broken player builds.",
    },
    {
      q: "AssetDatabase.RenameAsset vs File.Move?",
      options: [
        "Identical",
        "RenameAsset updates meta/GUID refs; File.Move can orphan meta",
        "File.Move updates GUIDs better",
        "Neither affects references",
      ],
      answer: "RenameAsset updates meta/GUID refs; File.Move can orphan meta",
      explain: "Speak Unity’s asset language in tools.",
    },
    {
      q: "ScriptableObject for TA tools?",
      options: [
        "Only for cameras",
        "Shared data configs/catalogs as assets",
        "Replace Mesh Colliders",
        "Bake lightmaps",
      ],
      answer: "Shared data configs/catalogs as assets",
      explain: "Versionable authorable data.",
    },
    {
      q: "MaterialPropertyBlock helps avoid?",
      options: [
        "Creating unique Materials via .material for per-renderer tweaks",
        "Using Prefabs",
        "Compression",
        "Addressables",
      ],
      answer: "Creating unique Materials via .material for per-renderer tweaks",
      explain: "Protects batching habits.",
    },
  ],
  "lesson-python": [
    {
      q: "Python for TAs often means?",
      options: [
        "Console multiplayer netcode",
        "DCC/pipeline automation — rename, export, validate",
        "Replacing HLSL always",
        "Writing GPU drivers",
      ],
      answer: "DCC/pipeline automation — rename, export, validate",
      explain: "Glue between art tools and engine. (Roda — languages TAs meet)",
    },
    {
      q: "Why learn regex in pipelines?",
      options: [
        "It replaces UVs",
        "Batch match/rename/validate naming patterns",
        "Compress ASTC",
        "Bake probes",
      ],
      answer: "Batch match/rename/validate naming patterns",
      explain: "Tiny patterns, huge time saves.",
    },
    {
      q: "Guerrilla script vs production tool?",
      options: [
        "Same diligence always forever",
        "Guerrilla unblocks today; production tools need tests/docs/shared ownership",
        "Production tools must never help artists",
        "Guerrilla scripts must ship to players",
      ],
      answer:
        "Guerrilla unblocks today; production tools need tests/docs/shared ownership",
      explain: "Roda’s guerrilla vs tools-team framing.",
    },
    {
      q: "Fail loudly on bad files means?",
      options: [
        "Silent skip forever",
        "Validate contracts and error clearly when data is wrong",
        "Crash the GPU",
        "Delete the project",
      ],
      answer: "Validate contracts and error clearly when data is wrong",
      explain: "Fragile parsers create cursed bugs.",
    },
    {
      q: "One-line-at-a-time programming habit?",
      options: [
        "Rewrite everything nightly",
        "Tiny steps: write a little, verify, continue",
        "Never run the script",
        "Only code on Fridays",
      ],
      answer: "Tiny steps: write a little, verify, continue",
      explain: "Roda Rule #1 style task focus.",
    },
  ],
  "lesson-csharp": [
    {
      q: "C# for Unity TAs mainly powers?",
      options: [
        "Maya deformers only",
        "Editor tools and some runtime systems/configs",
        "HLSL compilation exclusively",
        "Photoshop plugins only",
      ],
      answer: "Editor tools and some runtime systems/configs",
      explain: "Language match the problem.",
    },
    {
      q: "asmdef benefit?",
      options: [
        "Larger monolithic compiles forever",
        "Modular assemblies; control editor vs runtime references",
        "Delete meta files",
        "Force unique materials",
      ],
      answer: "Modular assemblies; control editor vs runtime references",
      explain: "Cleaner tool packaging and compile times.",
    },
    {
      q: "Prefer AssetDatabase APIs when?",
      options: [
        "Moving assets inside Unity projects",
        "Editing OS wallpaper only",
        "Baking breadcrumbs",
        "Authoring fonts",
      ],
      answer: "Moving assets inside Unity projects",
      explain: "Keeps references healthy.",
    },
    {
      q: "Avoid per-frame .material access because?",
      options: [
        "It is free",
        "It instantiates unique materials and can break batching",
        "It deletes LODs",
        "It turns off lightmaps",
      ],
      answer: "It instantiates unique materials and can break batching",
      explain: "Use MPB/shared instances.",
    },
    {
      q: "Editor menu tool example?",
      options: [
        "Select materials missing GPU instancing",
        "Compile the kernel",
        "Author Niagara modules in UE",
        "Cook Android NDK",
      ],
      answer: "Select materials missing GPU instancing",
      explain: "Make the right check one click away.",
    },
  ],
  "lesson-git": [
    {
      q: "Never commit which Unity folders?",
      options: [
        "Assets and Packages manifests carefully managed",
        "Library/Temp/Obj cache junk",
        "ProjectSettings always empty",
        "README",
      ],
      answer: "Library/Temp/Obj cache junk",
      explain: "Caches regenerate; pollute history and diffs.",
    },
    {
      q: "Small commits help TAs because?",
      options: [
        "Harder bisects",
        "Clear history for pipeline code and easier revert/bisect",
        "Larger binaries always",
        "No messages needed",
      ],
      answer: "Clear history for pipeline code and easier revert/bisect",
      explain: "Treat tools like product code.",
    },
    {
      q: "Binary asset merge pain means?",
      options: [
        "Always auto-merge FBX casually",
        "Coordinate ownership, locks, or smaller asset splits",
        "Store Library in git",
        "Disable .meta",
      ],
      answer: "Coordinate ownership, locks, or smaller asset splits",
      explain: "Huge binary merges wreck weeks.",
    },
    {
      q: "Useful commit message habit?",
      options: [
        "fix",
        "Explain why + what pipeline impact briefly",
        "Paste entire logs",
        "Emoji only",
      ],
      answer: "Explain why + what pipeline impact briefly",
      explain: "Future you will thank present you.",
    },
    {
      q: "When seed/content regenerates in apps, bump version so?",
      options: [
        "Nothing updates",
        "Existing installs soft-fill/refresh seed-owned content",
        "Delete user journals always",
        "Force-push git",
      ],
      answer: "Existing installs soft-fill/refresh seed-owned content",
      explain: "Offline apps need careful migration — same idea as content versions.",
    },
  ],
  "lesson-build-pipeline": [
    {
      q: "Shader variants inflate?",
      options: [
        "Only disk fonts",
        "Build time and memory if overgrown",
        "Network latency only",
        "Audio bitrates",
      ],
      answer: "Build time and memory if overgrown",
      explain: "Strip unused keywords.",
    },
    {
      q: "Addressables remote content helps?",
      options: [
        "Bake everything into one unchangeable binary forever",
        "Update/stream content without reshipping the whole player",
        "Delete meta files",
        "Replace physics",
      ],
      answer: "Update/stream content without reshipping the whole player",
      explain: "Live-ops friendly delivery.",
    },
    {
      q: "CI headless builds catch?",
      options: [
        "Import and compile failures early",
        "Player feelings",
        "Marketing blurbs",
        "Voice casting",
      ],
      answer: "Import and compile failures early",
      explain: "Broken assets fail before QA week.",
    },
    {
      q: "Build size TA levers?",
      options: [
        "Compress textures, strip variants, prune packages, remote content",
        "Duplicate every sample",
        "Commit Library",
        "Use 8k UI everywhere",
      ],
      answer: "Compress textures, strip variants, prune packages, remote content",
      explain: "Ship size is a content problem.",
    },
    {
      q: "Pin package versions because?",
      options: [
        "Surprise upgrades mid-milestone are fun",
        "Reproducible builds and fewer silent pipeline breaks",
        "URP forbids pins",
        "Git ignores packages",
      ],
      answer: "Reproducible builds and fewer silent pipeline breaks",
      explain: "Package Manager discipline.",
    },
  ],
  "lesson-asset-pipeline": [
    {
      q: "Scale/axis mismatches are?",
      options: [
        "Unavoidable forever",
        "Classic DCC→engine defects validation should catch",
        "Only audio bugs",
        "Caused by bloom",
      ],
      answer: "Classic DCC→engine defects validation should catch",
      explain: "Handoff checklist item #1.",
    },
    {
      q: "Naming conventions enable?",
      options: [
        "Automation, search, and clean handoffs",
        "Emojis in engines",
        "Deleting LODs",
        "Offline-only art",
      ],
      answer: "Automation, search, and clean handoffs",
      explain: "Humans and scripts share one language.",
    },
    {
      q: "Content validation gate?",
      options: [
        "Manual hope",
        "Automated fail on import/CI for bad naming/tris/UVs/formats",
        "Ignore tables",
        "Post only",
      ],
      answer: "Automated fail on import/CI for bad naming/tris/UVs/formats",
      explain: "Stop bad assets before they spread.",
    },
    {
      q: "Read/Write Enabled should be?",
      options: [
        "Always on for every mesh",
        "Off unless runtime needs CPU access",
        "Forced for lightmaps",
        "A post effect",
      ],
      answer: "Off unless runtime needs CPU access",
      explain: "Silent memory tax otherwise.",
    },
    {
      q: "Texel density consistency matters for?",
      options: [
        "Modular kits looking coherent in one shot",
        "Git LFS only",
        "Audio attenuation",
        "NavMesh only",
      ],
      answer: "Modular kits looking coherent in one shot",
      explain: "Blurry next to sharp breaks immersion.",
    },
  ],
  "lesson-procedural": [
    {
      q: "Procedural content risk without rules?",
      options: [
        "Perfect budgets always",
        "Chaotic density, clipping, and unreadable play space",
        "Automatic packaging",
        "Free Nanite",
      ],
      answer: "Chaotic density, clipping, and unreadable play space",
      explain: "Rules + budgets + validation.",
    },
    {
      q: "Why seedable randomness?",
      options: [
        "Repro bugs and tune feeling of fairness",
        "Make QA impossible",
        "Remove telemetry",
        "Break saves always",
      ],
      answer: "Repro bugs and tune feeling of fairness",
      explain: "Design literacy — fairness of chance. (Playlist)",
    },
    {
      q: "PCG graphs are good for?",
      options: [
        "Hand-placing every tree uniquely forever",
        "Rules-driven scatter/filter/spawn of content",
        "Writing audio middleware",
        "Replacing source control",
      ],
      answer: "Rules-driven scatter/filter/spawn of content",
      explain: "Assembly at scale.",
    },
    {
      q: "Simple rules → deep outcomes relates to?",
      options: [
        "Feature pile maximalism only",
        "Elegant systems (simplicity birthing complexity)",
        "Deleting playtests",
        "Ignoring designers",
      ],
      answer: "Elegant systems (simplicity birthing complexity)",
      explain: "Prefer curated params over endless knobs. (Playlist / RoP systems)",
    },
    {
      q: "TA role in procedural kits?",
      options: [
        "No documentation",
        "Expose safe params, validate outputs, enforce budgets",
        "Only paint albedo",
        "Ban LODs",
      ],
      answer: "Expose safe params, validate outputs, enforce budgets",
      explain: "Authorable + measurable.",
    },
  ],
  "lesson-houdini": [
    {
      q: "HDA means?",
      options: [
        "Hardware Draw Accelerator",
        "Houdini Digital Asset — packaged procedural tool",
        "HDR Atlas",
        "Hitbox Debug Array",
      ],
      answer: "Houdini Digital Asset — packaged procedural tool",
      explain: "Artists drive parameters; outputs stay stable.",
    },
    {
      q: "Good HDA exposes?",
      options: [
        "Every internal node",
        "Few artist-safe params, defaults, errors, export/LOD options",
        "Random unnamed floats",
        "Nothing",
      ],
      answer: "Few artist-safe params, defaults, errors, export/LOD options",
      explain: "Authorability + contracts.",
    },
    {
      q: "Why procedural LODs in Houdini?",
      options: [
        "Remove the need for budgets",
        "Repeatable lower-detail variants without heroic remodel each time",
        "Replace textures",
        "Compile HLSL",
      ],
      answer: "Repeatable lower-detail variants without heroic remodel each time",
      explain: "Pipeline leverage.",
    },
    {
      q: "Engine export discipline?",
      options: [
        "Ignore scale/units",
        "Stable attributes, naming, and formats the importer expects",
        "One unique material per leaf always",
        "Skip validation",
      ],
      answer: "Stable attributes, naming, and formats the importer expects",
      explain: "Downstream tools trust contracts.",
    },
    {
      q: "PDG-style thinking is?",
      options: [
        "One-off clicks never repeated",
        "Cookable chains: generate → validate → export",
        "Only sculpting",
        "Only offline VFX film",
      ],
      answer: "Cookable chains: generate → validate → export",
      explain: "Rebuildable content.",
    },
  ],
  "lesson-unreal": [
    {
      q: "Nanite primary idea?",
      options: [
        "Audio streaming",
        "Virtualized micropoly geometry for dense rigid meshes",
        "UI text shaping",
        "Git LFS",
      ],
      answer: "Virtualized micropoly geometry for dense rigid meshes",
      explain: "Watch exceptions (skinned/WPO/translucency cases).",
    },
    {
      q: "Lumen provides?",
      options: [
        "Dynamic GI/reflections paths in UE5",
        "Only baked lightmaps forever",
        "Physics cloth only",
        "Android packaging",
      ],
      answer: "Dynamic GI/reflections paths in UE5",
      explain: "Still budget content carefully.",
    },
    {
      q: "MIC vs MID?",
      options: [
        "Identical always",
        "MIC shared cooked params; MID runtime for gameplay changes",
        "MID only in editor",
        "MIC cannot override colors",
      ],
      answer: "MIC shared cooked params; MID runtime for gameplay changes",
      explain: "Pick intentionally.",
    },
    {
      q: "World Partition helps?",
      options: [
        "Stream large worlds in cells",
        "Delete LODs",
        "Replace source art",
        "Compile C#",
      ],
      answer: "Stream large worlds in cells",
      explain: "Open-world loading hygiene.",
    },
    {
      q: "PSO hitch mitigation?",
      options: [
        "Ignore first use stalls",
        "Precache/collect PSOs so first use does not stall",
        "Add bloom",
        "Disable Insights",
      ],
      answer: "Precache/collect PSOs so first use does not stall",
      explain: "Stutter that looks random until traced.",
    },
  ],
  "lesson-niagara": [
    {
      q: "Niagara System vs Emitter?",
      options: [
        "Emitter owns systems",
        "System packages emitters; emitters define spawn/update/renderers",
        "They are materials",
        "Only used for audio",
      ],
      answer: "System packages emitters; emitters define spawn/update/renderers",
      explain: "Shared FX vocabulary.",
    },
    {
      q: "Attribute vs parameter in Niagara?",
      options: [
        "Identical",
        "Attributes per particle; parameters system-level inputs",
        "Parameters per particle only",
        "Attributes are textures only",
      ],
      answer: "Attributes per particle; parameters system-level inputs",
      explain: "Artists/gameplay drive parameters.",
    },
    {
      q: "Niagara budget concern?",
      options: [
        "Fill rate / particle cost like any transparent FX",
        "Only disk space",
        "Only font atlas",
        "Never measured",
      ],
      answer: "Fill rate / particle cost like any transparent FX",
      explain: "Same overdraw discipline.",
    },
    {
      q: "When Blueprint for TA helpers?",
      options: [
        "Hot GPU paths at massive scale always",
        "Fast iteration for tools/prototypes; C++ when hot/editor scale needs it",
        "Never",
        "Only for landscapes",
      ],
      answer:
        "Fast iteration for tools/prototypes; C++ when hot/editor scale needs it",
      explain: "Pick the speed vs performance lane.",
    },
    {
      q: "Module stack thinking helps?",
      options: [
        "Compose FX behaviors from reusable modules",
        "Ban sharing",
        "Force unique renderers always",
        "Skip documentation",
      ],
      answer: "Compose FX behaviors from reusable modules",
      explain: "Team leverage over one-off hero graphs.",
    },
  ],
  "lesson-materials": [
    {
      q: "Why material instances over duplicated masters?",
      options: [
        "More permutations always",
        "Centralize fixes, safer params, fewer variants/batches broken",
        "Force unique shaders",
        "Disable mipmaps",
      ],
      answer: "Centralize fixes, safer params, fewer variants/batches broken",
      explain: "Production hygiene.",
    },
    {
      q: "Static Switch Parameter benefit?",
      options: [
        "Runtime branch cost for every feature",
        "Compile-time strip of unused paths",
        "Deletes Nanite",
        "Bakes audio",
      ],
      answer: "Compile-time strip of unused paths",
      explain: "Cheaper than dynamic everything-on shaders.",
    },
    {
      q: "Blend mode / domain wrong means?",
      options: [
        "Only prettier names",
        "Broken sorting/lighting/cost assumptions",
        "Faster GI",
        "Automatic atlasing",
      ],
      answer: "Broken sorting/lighting/cost assumptions",
      explain: "Masters need intentional defaults.",
    },
    {
      q: "Instruction count on foliage care?",
      options: [
        "Irrelevant on dense pixels",
        "Proxy for cost when covering huge screen areas",
        "Only CPU",
        "Only audio",
      ],
      answer: "Proxy for cost when covering huge screen areas",
      explain: "Budget masters, not just node beauty.",
    },
    {
      q: "Document params because?",
      options: [
        "Artists need predictable safe knobs",
        "Engines ban tooltips",
        "Instances cannot override",
        "Only producers read materials",
      ],
      answer: "Artists need predictable safe knobs",
      explain: "Undocumented floats are landmines.",
    },
  ],
  "lesson-pcg": [
    {
      q: "UE5 PCG framework is for?",
      options: [
        "Rules-driven sampling/filtering/spawning of content",
        "Compiling HLSL",
        "Physics cloth only",
        "Audio DSP",
      ],
      answer: "Rules-driven sampling/filtering/spawning of content",
      explain: "Procedural assembly graphs.",
    },
    {
      q: "Validation in PCG pipelines?",
      options: [
        "Optional vibes",
        "Catch density/collision/budget violations before ship",
        "Delete LODs",
        "Replace source control",
      ],
      answer: "Catch density/collision/budget violations before ship",
      explain: "Procedural without gates is chaos.",
    },
    {
      q: "Systems thinking helps PCG because?",
      options: [
        "Objects/attributes/relationships/environment frame better rules",
        "Rules never interact",
        "Design books are irrelevant",
        "Only textures matter",
      ],
      answer: "Objects/attributes/relationships/environment frame better rules",
      explain: "Rules of Play systems lens for tool builders.",
    },
    {
      q: "Authorable PCG means?",
      options: [
        "Designers/artists can tune without rewriting graphs daily",
        "Only engineers may touch density",
        "No documentation",
        "Hardcode every constant",
      ],
      answer: "Designers/artists can tune without rewriting graphs daily",
      explain: "TA craft — safe surfaces.",
    },
    {
      q: "Fairness/repro for procedural?",
      options: [
        "Seed controls and readable constraints so chance feels fair",
        "Never seed",
        "Randomize file GUIDs mid-play",
        "Hide all outcomes",
      ],
      answer: "Seed controls and readable constraints so chance feels fair",
      explain: "Playlist fairness + meaningful outcomes.",
    },
  ],
  "lesson-portfolio": [
    {
      q: "Strong TA case study includes?",
      options: [
        "Only final beauty shots",
        "Constraints, approach, before/after metrics, learnings",
        "Secret private folders only",
        "Unexplained zip dumps",
      ],
      answer: "Constraints, approach, before/after metrics, learnings",
      explain: "Prove impact.",
    },
    {
      q: "Vertical slice in a portfolio?",
      options: [
        "A short complete quality bar across disciplines",
        "One unfinished UI mock",
        "Only a shader sphere",
        "A resume PDF",
      ],
      answer: "A short complete quality bar across disciplines",
      explain: "Shows ship thinking.",
    },
    {
      q: "Optimization piece should show?",
      options: [
        "Captures and numbers, not slogans",
        "More post only",
        "Deleted profilers",
        "Unmetered guesses",
      ],
      answer: "Captures and numbers, not slogans",
      explain: "Evidence over vibes.",
    },
    {
      q: "Document pipeline choices because?",
      options: [
        "Interviewers and future you need the why",
        "Studios hate docs",
        "Tools cannot be explained",
        "Only code matters",
      ],
      answer: "Interviewers and future you need the why",
      explain: "Narrative is part of the craft.",
    },
    {
      q: "Common portfolio miss?",
      options: [
        "No constraints or metrics — unexplained pretty finals",
        "Clear budgets",
        "Before/after",
        "Problem statement",
      ],
      answer: "No constraints or metrics — unexplained pretty finals",
      explain: "Make decisions visible.",
    },
  ],
  "lesson-interview-prep": [
    {
      q: "Best way to defend a TA decision in interview?",
      options: [
        "Louder opinions",
        "Describe constraints, metric, change, and result",
        "Refuse examples",
        "Only recitetoons",
      ],
      answer: "Describe constraints, metric, change, and result",
      explain: "Same as production negotiation.",
    },
    {
      q: "Production-ready asset means?",
      options: [
        "Pretty only",
        "Imports clean, budgets met, naming/LODs/instances, caveats documented",
        "No collision ever",
        "Unique material per tri",
      ],
      answer:
        "Imports clean, budgets met, naming/LODs/instances, caveats documented",
      explain: "Ship definition.",
    },
    {
      q: "Soft skill that sells TA tools?",
      options: [
        "Clear demos and docs that build trust",
        "Hiding tools from artists",
        "Never saying no",
        "Avoiding profilers",
      ],
      answer: "Clear demos and docs that build trust",
      explain: "Tools die without adoption.",
    },
    {
      q: "When asked CPU vs GPU bound?",
      options: [
        "Guess from FPS only",
        "Explain profiler signals then confirm with a capture",
        "Say they are the same",
        "Blame designers only",
      ],
      answer: "Explain profiler signals then confirm with a capture",
      explain: "Shows disciplined thinking.",
    },
    {
      q: "Nanite myth to correct?",
      options: [
        "It removes all GPU cost forever",
        "Overdraw/WPO/translucency/VFX still need budgets",
        "It deletes shadows",
        "It replaces art direction",
      ],
      answer: "Overdraw/WPO/translucency/VFX still need budgets",
      explain: "Interview myth-busting.",
    },
  ],
};
