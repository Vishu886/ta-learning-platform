/**
 * Overwrites interview-bank.ts with unique prompts per category.
 * Run: node scripts/gen-interview-bank.mjs
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const out = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "src", "lib", "curriculum", "interview-bank.ts");

function diff(i, n) {
  return Math.min(10, 1 + Math.floor((i / Math.max(1, n - 1)) * 9));
}

function pack(category, entries) {
  return entries.map((e, i) => ({
    id: `iv-${category}-${String(i + 1).padStart(3, "0")}`,
    category,
    difficulty: diff(i, entries.length),
    prompt: e[0],
    sampleAnswer: e[1],
    tags: e[2],
  }));
}

const unity = pack("unity", [
  ["Explain Renderer.material vs sharedMaterial and when to use MaterialPropertyBlock.", "`.material` instantiates a unique material (can break batching/leak). `.sharedMaterial` shares the asset. Use MaterialPropertyBlock for per-renderer parameter overrides without unique materials.", ["materials", "batching"]],
  ["How does the SRP Batcher reduce CPU cost, and what breaks it?", "It reduces set-pass work for compatible shader variants/CBUFFER layouts. Unique keywords, incompatible buffers, or certain material setups remove eligibility—verify in Frame Debugger.", ["srp-batcher"]],
  ["When do you pick URP vs HDRP?", "URP for scalable multi-platform and predictable cost; HDRP for high-end fidelity/physical lighting when the team can pay content and performance cost.", ["urp", "hdrp"]],
  ["What is required for GPU Instancing to actually batch?", "Shared mesh/material, shader instancing support, enabled on material, and preferably instanced props—not unique materials per instance. Confirm in Frame Debugger.", ["instancing"]],
  ["How do Addressables help live ops content updates?", "They catalog assets into groups with addresses/labels so remote catalogs/bundles can update without shipping a full player rebuild. Manage dependencies and versions carefully.", ["addressables"]],
  ["Describe a URP Renderer Feature you would ship.", "An outline/fullscreen effect injected after opaques: draw filtered renderers with a dedicated material, optionally using temporary RTs, without forking URP packages.", ["urp", "passes"]],
  ["How do you diagnose why batching broke?", "Frame Debugger: check material uniqueness, keywords, lightmap indices, negative scales, multi-pass shaders. Fix via consolidation, instancing, or static flags.", ["profiling", "batching"]],
  ["What are lightmap UV (UV1) requirements?", "Unique non-overlapping UVs in 0–1 with padding and enough density for bake resolution—overlaps cause bleeding/artifacts.", ["lighting", "uv"]],
  ["How should Editor-only code be isolated?", "Editor folders or asmdefs with Editor platform so AssetDatabase/UnityEditor APIs never enter player builds.", ["editor", "csharp"]],
  ["Explain mipmap streaming tradeoffs.", "Loads needed mips under a memory budget. Too low → blur; too high → lost savings. Tune per quality tier and profile residency.", ["memory", "textures"]],
  ["What does the Frame Debugger show that Profiler might not?", "Per-draw events: meshes, shaders, textures, and state changes—ideal for batching/setpass investigation.", ["profiling"]],
  ["How do Prefab Variants help production?", "They inherit a base prefab and override properties—share structure while allowing skin/LOD/stat differences without full duplication.", ["prefabs"]],
  ["Resources.Load vs Addressables?", "Resources embeds/loads from a special folder (harder to update/control). Addressables provide catalogs, remote update, and explicit release—prefer for production content.", ["addressables"]],
  ["How do you strip shader variants in builds?", "Use stripping settings/IPreprocessShaders, minimize keywords, and avoid unused shader_feature combinations so builds stay smaller and faster.", ["shaders", "build"]],
  ["What is a ScriptableObject good for in TA tools?", "Shared config/data assets (catalogs, budgets, VFX tables) editable in Inspector without scene objects.", ["csharp", "data"]],
  ["Explain camera stacking in URP.", "Multiple cameras composite into one output—e.g., FPS weapon camera with different FOV/clear flags over the world camera.", ["urp", "camera"]],
  ["How do AssetPostprocessors help pipelines?", "They enforce import presets (texture max size/compression, model scale/normals) automatically so artists cannot accidentally ship wrong settings.", ["pipeline"]],
  ["Static vs dynamic batching vs instancing—when each?", "Static for non-moving shared materials; dynamic limited runtime merge; instancing for many copies of one mesh with per-instance data—usually preferred for props/foliage.", ["batching"]],
  ["What causes SetPass calls to spike?", "Material/shader/keyword changes between draws. Reduce unique materials and incompatible variants.", ["profiling"]],
  ["How do you profile texture memory in Unity?", "Memory Profiler snapshots, texture detail views, and comparing mip streaming residency; track MB by category.", ["memory"]],
  ["What is the danger of GetPixels every frame?", "Forces GPU→CPU sync/readback, stalling the pipeline. Prefer AsyncGPUReadback or avoid on hot paths.", ["cpu", "sync"]],
  ["How do Light Probes / APV help dynamic objects?", "They sample baked/indirect lighting so dynamics receive ambient lighting consistent with static GI.", ["lighting"]],
  ["Explain URP quality tiers for platforms.", "Separate renderer/asset settings for Low/Med/High (shadows, MSAA, HDR, decals) mapped to SKUs so content remains readable on weak devices.", ["urp", "quality"]],
  ["What is VFX Graph best at vs Particle System?", "VFX Graph shines at large GPU effects; Shuriken is often simpler for small CPU-friendly FX and gameplay hooks—pick by scale and interaction.", ["vfx"]],
  ["How do you keep Prefabs from reference chaos?", "Guided nesting, variants, clear ownership folders, and avoiding nested overrides nobody understands; validate with GUID/meta discipline.", ["prefabs"]],
  ["What is DOTS/entities relevance for TAs (high level)?", "Massive instance counts may move to entities/hybrid renderer; TAs still care about materials/batching and authoring conversion pipelines.", ["advanced"]],
  ["How do you debug a pink material?", "Missing shader/variant for platform, wrong pipeline (URP shader on Built-in), or stripped shader—check Graphics settings and keywords.", ["shaders"]],
  ["Explain LODs with LOD Group.", "Swap meshes by screen-relative transition height; preserve silhouette; test motion popping; optional fade.", ["lod"]],
  ["What is a Render Texture used for in gameplay?", "Mirrors, minimaps, remote cameras, water/refraction buffers, feedback effects—always watch resolution/format cost.", ["rt"]],
  ["How do you structure Addressable groups?", "Local critical boot vs remote cosmetics/levels; avoid tiny over-fragmentation; label by release train; document dependencies.", ["addressables"]],
  ["Burst/Jobs relevance for TA tools?", "Heavy mesh/texture processing in Editor or runtime generation can use Jobs/Burst for speed—great for validators and procgen.", ["csharp", "perf"]],
  ["What is Shader Graph Custom Function for?", "Calling HLSL includes when node graphs cannot express needed math cleanly—or to share code with handwritten shaders.", ["shader-graph"]],
  ["How do reflection probes get updated?", "Baked or realtime; box projection; importance vs cost. Misplaced probes make metals look wrong.", ["lighting"]],
  ["Explain canvas batching pitfalls in UI.", "Interleaved materials/fonts/masks break batches; atlasing and material sorting reduce UI CPU cost.", ["ui", "batching"]],
  ["What is a good import scale policy?", "1 unit = 1 meter, fix FBX exporter axis/scale, automate checks, reject outliers in validation.", ["pipeline"]],
  ["How do you handle transparent sorting issues?", "Minimize overlapping transparent layers, use alpha clip where possible, sort queues carefully, soft particles, and camera-facing cards sparingly.", ["transparency"]],
  ["What is Volume framework used for in URP/HDRP?", "Post/exposure/white balance overrides by camera/volume blending—art directs mood with priority/weights.", ["post"]],
  ["How do you validate a mobile SKU ready scene?", "Run device/profiler targets: 30fps log, overdraw view, texture MB, shadow count, and no sync hitches.", ["mobile"]],
  ["Explain async shader compilation pain.", "First-use compile hitches; warmup shaders/PSO-like approaches and reduce variants for smoother runs.", ["shaders", "hitch"]],
  ["How would you author a global wind controller?", "ScriptableObject or singleton pushing wind vector/strength to shader globals or MaterialPropertyBlocks for foliage consistency.", ["foliage", "shaders"]],
]);

const unreal = pack("unreal", [
  ["When should you avoid Nanite?", "Skinned meshes and other unsupported/edge cases; always check current limitations and profile—Nanite is not universal.", ["nanite"]],
  ["What is a PSO hitch and how do you mitigate it?", "First-use pipeline state compile stall. Use PSO caching/precaching and reduce unique states; collect from playthroughs.", ["pso"]],
  ["Master material vs material instance—why care?", "Masters hold graphs/switches; instances override params. Centralizes fixes and allows stripped feature permutations.", ["materials"]],
  ["ISM vs HISM for foliage?", "HISM adds hierarchical LOD/cluster culling better for massive instance counts; ISM is simpler instancing.", ["foliage"]],
  ["How does Lumen change lighting workflow?", "Dynamic GI/reflections reduce classic lightmap dependence, with scalability cost. Exposure and material quality still matter.", ["lumen"]],
  ["Niagara GPU vs CPU simulation tradeoffs?", "GPU for large counts with limited complex queries; CPU for complex collision/logic at lower counts.", ["niagara"]],
  ["What problem does World Partition solve?", "Streams large worlds by cells so only nearby data loads—foundation for UE5 open worlds.", ["world-partition"]],
  ["How do you investigate hitches with Unreal Insights?", "Trace Game/Render/RHI timelines, correlate streaming/PSO/GC/shader compiles, reproduce deterministically.", ["profiling"]],
  ["Why use Static Switch Parameters?", "Compile-time feature stripping per instance—cheaper than dynamic branches for optional layers.", ["materials"]],
  ["How do PCG exclusion volumes help?", "Remove generated points near paths/authored spaces so scatter does not block gameplay or spoil composition.", ["pcg"]],
  ["Virtual Shadow Maps vs classic cascades?", "VSMs page shadow detail differently for quality/scale; cost profile differs—validate per platform scalability.", ["shadows"]],
  ["When is Substrate relevant?", "UE material evolution toward more modular shading layers; evaluate adoption carefully for production stability.", ["materials"]],
  ["What is a Data Layer?", "World Partition mechanism to toggle/load logical actor sets (night variant, quest props).", ["world"]],
  ["How do you keep material instruction counts down?", "Static switches, fewer texture samples, shared MFs, avoid unnecessary math in pixel-heavy materials like foliage.", ["optimization"]],
  ["Explain Nanite + World Position Offset caveats.", "Heavy WPO can reduce Nanite benefits or hit limitations—profile and constrain displacement.", ["nanite"]],
  ["Niagara user parameters best practices?", "Expose curated designer knobs with ranges; keep systems reusable; avoid duplicate near-copies.", ["niagara"]],
  ["How do you pool Niagara systems?", "Reuse components instead of SpawnAtLocation spam; release/return to pool; watch significance management.", ["niagara", "perf"]],
  ["What is Control Rig used for (TA context)?", "Procedural animation/rigging tools—TAs may support pipelines that generate or validate skeletal setups.", ["animation"]],
  ["Stat Unit vs deeper GPU captures?", "Stat Unit/GPU for quick field signals; Insights/RenderDoc/Pix for root cause.", ["profiling"]],
  ["How do you author a master for wetness/dirt layers?", "Parameterize layers with static switches; pack masks; expose intensity/tint; instances enable only needed features.", ["materials"]],
  ["PCG hierarchical generation purpose?", "Generate large areas in streaming-friendly hierarchy for performance and World Partition compatibility.", ["pcg"]],
  ["What causes shader compile stalls in PIE?", "New permutations/materials; precache and reduce uniqueness; cook shaders for targets.", ["shaders"]],
  ["Lumen software vs hardware paths (high level)?", "Hardware RT path higher quality/cost where supported; software path broader reach—choose scalability tier.", ["lumen"]],
  ["How do you profile texture memory in UE?", "MemReport, statistics, and texture streaming visualizations; audit huge non-mipped UI/textures.", ["memory"]],
  ["Blueprint vs C++ for TA tools?", "BP for iteration/design hooks; C++/Python for robust pipeline/editor utilities and performance-critical work.", ["tools"]],
  ["What is Merge Actors risk?", "Harder to iterate/instance later; can help bake statics but may hurt modularity—use deliberately.", ["content"]],
  ["Explain Auto-Instancing.", "Engine may auto-instance compatible draws; still prefer ISM/HISM authoring for dense intentional instances.", ["instancing"]],
  ["How do soft particle-like fades work conceptually?", "Depth compare fades quads near geometry to reduce hard intersections—costly if oversized.", ["vfx"]],
  ["World Partition cell sizing considerations?", "Balance streaming frequency vs memory; too small thrash; too large load spikes.", ["world"]],
  ["What is a Material Function?", "Reusable material subgraph; keep libraries documented like Shader Graph subgraphs.", ["materials"]],
  ["How do you prepare a PSO collection for a fight arena?", "Play representative sequences, gather PSOs, cook/cache for packaged builds, reduce novel states mid-combat.", ["pso"]],
  ["Niagara significance manager purpose?", "Scales/culls effects by importance/budget so distant FX do not dominate cost.", ["niagara"]],
  ["When use Landscape layers with PCG?", "Drive density masks (forest/rock) so scatter follows painted biomes consistently.", ["pcg", "landscape"]],
  ["Forward shading relevance in UE projects?", "Some mobile/targeted paths; understand shading model limits vs deferred defaults on high-end.", ["rendering"]],
  ["How do you handle translucent sort priority?", "Set priorities carefully, minimize overlaps, prefer opaque/card strategies when possible.", ["transparency"]],
  ["What is RHI thread role?", "Converts render commands to graphics API work; stalls here show as bubbles in Insights.", ["threads"]],
  ["Houdini Engine in UE use case?", "Cook HDAs in-editor for procedural buildings/rocks with parameter iteration—pipeline dependent.", ["houdini"]],
  ["How do you validate Nanite visually?", "Wireframe/Nanite visualization modes; check error/fallback; ensure LODs historically covered by Nanite clusters.", ["nanite"]],
  ["Sequencer relevance for TA reels?", "Cinematics/captures for look-dev and lighting comparisons with exact camera paths.", ["cinematics"]],
  ["Cross-porting a Unity master idea into UE?", "Map packing conventions, switches↔keywords, instance workflows; document parameter parity and cost deltas.", ["materials", "pipeline"]],
]);

const technicalArtist = pack("technical_artist", [
  ["How do you set a texture memory budget for a platform?", "Start from VRAM and overhead, reserve RTs/meshes/audio, allocate remaining by content category, enforce via importers and Memory Profiler audits.", ["budgets"]],
  ["Describe your asset validation philosophy.", "Automate must-fix gates in DCC/CI, warn soft rules, fail hard errors, and give artists actionable severity-tagged reports.", ["pipeline"]],
  ["How do you roll out a new master material?", "Pilot with one owner, document, migrate a wing, compare cost/visuals, train, deprecate old masters on a timeline.", ["materials"]],
  ["LOD authoring guidelines you enforce?", "Preserve silhouette, collapse inner detail first, stable pivots, tuned transitions, validate popping in motion.", ["lod"]],
  ["Art wants unique materials; eng wants batches—resolve?", "Measure, propose instances/MPB/atlases, A/B visuals, budget hero exceptions.", ["collaboration"]],
  ["What belongs in a TA weekly report?", "Tools shipped, gates, budget deltas, risks, asks—metric and short.", ["production"]],
  ["How do you maintain texel density?", "Agree px/m targets, checker in DCC, automate, document hero exceptions.", ["texturing"]],
  ["How do you evaluate a marketplace shader pack?", "Pipeline support, variants, mobile precision, params, license, maintenance, profile cost before adopting.", ["risk"]],
  ["Principles of a good game HDA?", "Few clear params, stable outputs, LOD/export built-in, readable errors, versioned cooks.", ["houdini"]],
  ["How do you mentor performance culture?", "Teach with visualizers, pair on fixes, checklists, celebrate measurable wins.", ["mentoring"]],
  ["What is a content budget document?", "Agreed per-SKU limits for tris, draws, texture MB, lights, overdraw, ms—living with owners.", ["budgets"]],
  ["How do you prioritize tool work vs firefighting?", "Impact × frequency, deadline risk, and whether a tool prevents repeats; communicate ETA transparently.", ["production"]],
  ["Describe a vertical slice TA checklist.", "Naming, LODs, materials instances, profiling pass, docs, known issues—shippable quality bar.", ["production"]],
  ["How do you introduce naming conventions?", "Publish short table, automate renamers/validators, grandfather plan, and PR template checks.", ["pipeline"]],
  ["Overdraw reduction playbook?", "Shrink quads, fewer layers, clip vs blend, LODs, soft particle care, camera fade distances.", ["vfx"]],
  ["How do you partner with QA on graphics bugs?", "Repro steps, capture attachments, platform, quality tier, and hypothesized pass/shader.", ["qa"]],
  ["When do you write an Editor tool vs a DCC tool?", "DCC when authoring-time/source truth; Editor when engine import/runtime context matters.", ["tools"]],
  ["Explain channel packing standards you prefer.", "ORM/MAOS conventions documented; never put sRGB data maps; validate importer flags.", ["textures"]],
  ["How do you handle last-minute art direction shader asks?", "Spike a scoped prototype, give cost estimate, offer cheaper approximations, and schedule polish if needed.", ["lookdev"]],
  ["What metrics prove a tool succeeded?", "Time saved, error rate down, adoption count, and fewer related bugs—ask artists.", ["tools"]],
  ["How do you approach engine upgrades?", "Branch, diff packages/shaders, golden scenes, automated builds, and a rollback plan.", ["migration"]],
  ["Describe cross-discipline communication habits.", "Prefer screenshots + numbers, write glossaries, avoid status theater, make asks crisp.", ["soft-skills"]],
  ["How do you budget shadow-casting lights?", "Cap counts/cascades/resolution per SKU; prefer baked for static mood; spot practicals carefully.", ["lighting"]],
  ["Impostors vs LODs when?", "Impostors for distant high-count objects with limited viewing angles; LODs when silhouette must rotate freely.", ["lod"]],
  ["How do you keep portfolio and production work aligned?", "Case studies from real constraints/metrics; never secret unmaintainable hero hacks.", ["portfolio"]],
  ["Python vs C# vs BP—pick for a validator?", "Python in DCC/CI often; C# Unity importers; BP for designer-facing UE toggles—not for hard gates.", ["tools"]],
  ["How do you document a subgraph/master?", "Purpose, inputs, screenshots, cost notes, do/don't, version.", ["docs"]],
  ["Scene hygiene standards?", "Empty pivots avoided, scales sane, no duplicated lights, LODs present, materials instanced.", ["content"]],
  ["How do you quantify 'looks better' in a review?", "A/B captures, exposure match, and budget deltas so taste debates stay grounded.", ["review"]],
  ["What is your approach to technical debt in shaders?", "Track variant count and forked masters; schedule consolidation spikes; kill unused keywords.", ["shaders"]],
  ["How do you support outsourcing partners?", "Spec sheets, validators, example packs, kickoff call, and reject criteria.", ["outsourcing"]],
  ["Color space pitfalls you watch for?", "Data maps as sRGB, double gamma, wrong UI atlases—validate importer and shader sampling.", ["color"]],
  ["How do you plan a profiling day?", "Baselines first, top-3 offenders, one fix per experiment, write results same day.", ["profiling"]],
  ["When is 'good enough' for VFX?", "Readable at gameplay speed under budget; stop when extra polish fails A/B or blows ms.", ["vfx"]],
  ["How do you coordinate with audio for effects?", "Shared event names/timings, Niagara/Unity hooks, and avoid particle lifetimes that leave audio hanging.", ["collaboration"]],
  ["Build size—what TA levers exist?", "Variant strip, texture size/compression, exclude unused, remote Addressables, prune packages.", ["build"]],
  ["How do you test artist-facing parameters?", "Give to an artist blind; if they break the look in 2 minutes, rethink ranges/defaults.", ["ux"]],
  ["Describe a failed tool and learning.", "Overscoped UI nobody used—next time ship CLI/dry-run in a day and grow with feedback.", ["tools"]],
  ["Security/legal note on store assets?", "Check redistribution licenses for shipped games; prefer owned/cleared content.", ["risk"]],
  ["How do you stay current without thrashing production?", "Spike weekends/spikes branches; adopt only after golden-scene validation and owner buy-in.", ["learning"]],
]);

const hr = pack("hr", [
  ["Why Technical Art?", "I like making art direction shippable at scale—crafting looks and building tools/pipelines so teams stay fast and in budget.", ["motivation"]],
  ["Walk me through your background.", "Summarize relevant games/education, highlight hybrid projects (shaders+tools), and end with what you want next.", ["background"]],
  ["Greatest strength?", "Cross-discipline communication and turning profiler data into practical art-facing fixes.", ["strengths"]],
  ["Weakness?", "Over-polishing tools—I timebox MVPs and seek early artist feedback.", ["weakness"]],
  ["Why this studio?", "Cite specific titles, tech stack, and art craft that match your skills; show research.", ["company"]],
  ["Where in 3 years?", "Mid/senior TA owning a domain, mentoring, still hands-on with measurable impact.", ["career"]],
  ["Salary expectations?", "Give a researched range and flexibility; emphasize role/scope fit.", ["comp"]],
  ["Remote/hybrid preference?", "State preference honestly and how you communicate asynchronously (docs, captures).", ["logistics"]],
  ["How do you handle feedback?", "Clarify intent, timebox response, show revisions with notes—ego out, craft in.", ["feedback"]],
  ["Team conflict example (short)?", "Disagree on cost vs look → data A/B → compromise with hero exceptions.", ["conflict"]],
  ["What motivates you daily?", "Shipping artist-usable systems and seeing budget metrics improve without killing style.", ["motivation"]],
  ["How do you learn new engines?", "Golden scenes, official docs for installed version, small spikes, then teach-back notes.", ["learning"]],
  ["Availability / start date?", "Clear dates; mention notice period if employed.", ["logistics"]],
  ["Do you prefer Unity or Unreal?", "Both competent; preference by problem—state depth honestly and transfer skills.", ["stack"]],
  ["Proudest project?", "Pick one with constraints, your role, metrics, and collaboration—not only beauty shots.", ["portfolio"]],
  ["Failure story?", "Importer bug → owned it → validator + postmortem.", ["failure"]],
  ["How do you work with producers?", "Budgets, risk lists, and demoable milestones—no surprise slips.", ["producers"]],
  ["Open-source/community involvement?", "Share talks, tools, or writeups if any; otherwise disciplined self-study with artifacts.", ["community"]],
  ["Visa/work authorization?", "Answer accurately per your situation.", ["logistics"]],
  ["Questions for us?", "Ask about TA ownership, budgets, engine versions, and mentoring culture.", ["curiosity"]],
  ["How do you handle crunch opinions?", "Prefer sustainable planning; if crunch happens, protect health and communicate honestly.", ["culture"]],
  ["Are you willing to own on-call/liveops?", "Clarify boundaries; for liveops TA, yes with playbook and handoff.", ["liveops"]],
  ["Leadership interest?", "Can lead domain without leaving crafting; interested in mentoring ladders.", ["leadership"]],
  ["Multi-project juggling?", "Priority matrix with leads; WIP limits; clear status artifacts.", ["productivity"]],
  ["What does success in first 90 days look like?", "Learn pipelines, ship a small tool/fix, earn trust via reliable demos.", ["onboarding"]],
]);

const shader = pack("shader", [
  ["Explain Fresnel and a game use.", "View-angle dependent reflectance—rims, water edges, shields, silhouette read.", ["fresnel"]],
  ["Why can discard/clip hurt?", "Breaks early-Z benefits and can be costly on cutout foliage—LOD carefully.", ["performance"]],
  ["Tangent-space normal requirements?", "Correct tangents, UVs, UnpackNormal; watch mirrored UV tangents.", ["normals"]],
  ["What is shader variant explosion?", "Keyword combinatorics inflate build time/memory/hitches—strip and minimize.", ["variants"]],
  ["Forward vs deferred for materials?", "Deferred G-buffer limits material models but lights many lights in screen space; forward shades per object—often better for custom/transparent cases.", ["rendering"]],
  ["What does a normal map store?", "Perturbed normals (usually tangent space) to fake detail without geometry.", ["normals"]],
  ["Energy conservation meaning?", "Don't reflect more light than received—guides metal/rough parameter ranges.", ["pbr"]],
  ["Half vs float on mobile?", "Half can be faster but risks artifacts; keep positions/sensitive math in float.", ["mobile"]],
  ["Inverted hull outlines?", "Extrude along normals in a back-face pass to fake comic outlines.", ["toon"]],
  ["What are derivatives used for?", "ddx/ddy for mip/edge tricks; unsafe in divergent dynamic branches.", ["hlsl"]],
  ["Albedo sRGB vs mask linear?", "Color often sRGB; roughness/masks/data linear—wrong flags tint and break PBR.", ["color-space"]],
  ["How do you cheapen a water shader?", "Half-res RT, fewer scrolled normals, soft foam only near camera, skip refraction on low SKU.", ["water"]],
  ["Stencil use cases?", "Masks for x-ray, portals, outlines, UI underlays.", ["passes"]],
  ["What is a CBUFFER concern for SRP Batcher?", "Compatible layouts across materials of the same variant; mismatches kill batching.", ["srp"]],
  ["Screen-space vs mesh outlines tradeoff?", "SS edges catch image features cheaply but miss silhouette control; mesh hull is controllable and anim-friendly with cost.", ["outline"]],
  ["Parallax/POM cost note?", "Extra dependent texture taps/iterations—reserve for heroes; provide low SKU fallback.", ["detail"]],
  ["How do you expose artist parameters well?", "Named ranges, categories, previews, and hide debug research knobs.", ["authoring"]],
  ["Transparent sorting hell—mitigations?", "Reduce overdraw, alpha clip, dithered LOD, fewer sheets, careful queues.", ["transparency"]],
  ["What is a custom lighting model risk?", "Breaks deferred assumptions or looks inconsistent under GI—document supported pipelines.", ["lighting"]],
  ["Compute vs fullscreen pixel blur?", "Compute can be cache-friendlier for some kernels; measure—do not assume.", ["compute"]],
  ["Flow maps purpose?", "Encode directionality for water/lava animated UVs beyond simple scroll.", ["uv"]],
  ["Vertex animation wind hazards?", "Pivot inconsistencies, missing masks, and broken batching if unique materials—use shared globals.", ["foliage"]],
  ["How do you debug NaNs in shaders?", "Isolate nodes/math, saturate inputs, check zero divides, use debug colors/views.", ["debug"]],
  ["Uber shader vs many small shaders?", "Uber with switches can reduce maintenance but explode variants if careless; balance team scale.", ["architecture"]],
  ["What is premultiplied alpha for?", "Better blending for VFX glow/halos and mip generation without dark fringes.", ["vfx"]],
]);

const behavioral = pack("behavioral", [
  ["Tell me about a production crisis you helped resolve (STAR).", "VFX over budget → measured overdraw → shrank/pooled/LOD → ~35% GPU ms saved with art A/B approval.", ["star"]],
  ["Disagreement with an art director?", "Proposed cheaper stylization matching intent, showed metrics, hero exceptions preserved vision.", ["conflict"]],
  ["Owned a mistake?", "Bad sRGB importer → revert/fix/validator/postmortem.", ["ownership"]],
  ["Mentoring example?", "Paired on MPB vs unique materials; junior later led batching cleanup.", ["mentoring"]],
  ["Tight deadline tradeoff?", "Cut non-hero polish, locked budgets, daily risk list with producer.", ["deadline"]],
  ["Hard feedback you received?", "Tools too complex → shipped dry-run simpler UI; adoption rose.", ["feedback"]],
  ["Cross-team collaboration win?", "Worked lighting + eng on probe volumes; eliminated dark characters; shared doc.", ["collab"]],
  ["Ambiguity handling?", "Wrote assumptions doc, spiked two options, socialized choice with captures.", ["ambiguity"]],
  ["Time you influenced without authority?", "Showed Frame Debugger to leads; secured LOD tasking across outsourcers.", ["influence"]],
  ["Learning from a failed ship?", "Skipped platform QA; now golden-device checklist mandatory.", ["learning"]],
  ["Conflict with engineering?", "Disagreed on unique mats → experiments proved batch win; agreed exceptions list.", ["conflict"]],
  ["How you communicate status?", "Weekly metrics + blockers; demos over adjectives.", ["comms"]],
  ["Helping a struggling teammate?", "Paired two hours, wrote checklist, checked next day—unblocked without takeover.", ["team"]],
  ["Saying no to a feature?", "Shown budget impact and offered alternate that hit 80% of the feel.", ["boundaries"]],
  ["Multitasking failure?", "Context switched too much → WIP limit of two tools; throughput improved.", ["productivity"]],
  ["Initiative beyond ticket?", "Noticed texture MB creep → built folder rule postprocessor; quietly saved VRAM.", ["initiative"]],
  ["Receiving contradictory notes?", "Replayed with both stakeholders present and locked a decision owner.", ["conflict"]],
  ["Proud mentoring moment?", "Junior presented optimization case study in review—culture shift.", ["mentoring"]],
  ["Stress management?", "Capture first, narrow hypotheses, walk/break, then fix—avoid thrash.", ["stress"]],
  ["Why should we hire you?", "I ship artist-usable systems with measured wins and clear docs—portfolio proves it.", ["close"]],
]);

const technical = pack("technical", [
  ["CPU vs GPU bound—how do you tell?", "Profiler: GPU idle with low FPS → CPU/submit; GPU saturated → GPU. Confirm with captures.", ["profiling"]],
  ["What is overdraw?", "Writing pixels multiple times; common with transparent VFX/UI; visualize and shrink coverage.", ["overdraw"]],
  ["Draw call vs triangle bottleneck?", "Many small objects → CPU/draw; few dense meshes → GPU vertex/pixel—measure.", ["optimization"]],
  ["Why mipmaps matter?", "Reduce aliasing and bandwidth at distance by sampling smaller mips.", ["textures"]],
  ["What is a render graph?", "Declares passes/resources; culls unused work and manages lifetimes more safely.", ["rendering"]],
  ["Early-Z benefit?", "Reject occluded pixels before expensive shading when depth state allows.", ["gpu"]],
  ["Bandwidth vs ALU bound?", "Large RTs/formats → bandwidth; heavy math with few textures may be ALU—use counters.", ["gpu"]],
  ["Occlusion culling purpose?", "Skip hidden objects to save CPU/GPU when hierarchy supports it.", ["culling"]],
  ["MSAA vs TAA?", "MSAA costly especially deferred; TAA cheaper temporally with soft/ghost tradeoffs.", ["aa"]],
  ["What is a hitch vs low FPS?", "Hitch = spike (streaming/PSO/GC); low FPS = sustained cost—different fixes.", ["profiling"]],
]);

const coding = pack("coding", [
  ["Why AssetDatabase.RenameAsset over File.Move?", "Keeps .meta/GUID references coherent; raw file moves break links.", ["unity", "editor"]],
  ["How do you write an undo-safe Editor change?", "Use SerializedObject/SerializedProperty or Undo APIs rather than silent field writes.", ["editor"]],
  ["ScriptableObject vs MonoBehaviour for config?", "SO for shared assets; MB for scene-instanced behaviour.", ["csharp"]],
  ["Danger of Update()-heavy tools?", "Editor lag and hidden cost; prefer callbacks/buttons/validators on import.", ["editor"]],
  ["How do you unit test naming rules?", "Pure functions + EditMode NUnit tests around string transforms.", ["testing"]],
  ["Python CLI exit codes why?", "CI needs non-zero on validation failure to block merges.", ["python"]],
  ["Idempotent pipeline script meaning?", "Running twice yields same result without corrupting content.", ["python"]],
  ["Avoiding Player build breaks from Editor code?", "asmdef Editor-only assemblies / #if UNITY_EDITOR guards.", ["csharp"]],
  ["AsyncGPUReadback pattern?", "Request, wait next frames via callback; never block main thread waiting synchronously in gameplay.", ["gpu"]],
  ["JSON report schema tip?", "Version field, severities, file paths, rule ids—stable for importers/CI.", ["python"]],
]);

const all = [...unity, ...unreal, ...technicalArtist, ...hr, ...shader, ...behavioral, ...technical, ...coding];

const body = all
  .map(
    (it) => `  {
    id: ${JSON.stringify(it.id)},
    category: ${JSON.stringify(it.category)},
    difficulty: ${it.difficulty},
    prompt: ${JSON.stringify(it.prompt)},
    sampleAnswer: ${JSON.stringify(it.sampleAnswer)},
    tags: ${JSON.stringify(it.tags)},
  }`,
  )
  .join(",\n");

const file = `import type { InterviewItem } from "./types";

/** Unique interview prompts: Unity 40, Unreal 40, TA 40, HR 25, Shader 25, Behavioral 20, Technical 10, Coding 10. */
export const interviewBank: InterviewItem[] = [
${body}
];
`;

fs.writeFileSync(out, file, "utf8");
console.log("Wrote", all.length, "interview items");
console.log({
  unity: unity.length,
  unreal: unreal.length,
  technical_artist: technicalArtist.length,
  hr: hr.length,
  shader: shader.length,
  behavioral: behavioral.length,
  technical: technical.length,
  coding: coding.length,
});
