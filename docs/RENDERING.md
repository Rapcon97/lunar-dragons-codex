# Rendering and performance

Use the native World Engine for planetary work. Inspect actual silhouettes, terrain and scale at the intended viewing distance. Keep one identity and geography across views.

| View | Starting points |
| --- | --- |
| Subsector, system and orbit | `WorldEngineSubsector.tsx`, `WorldEngineOrbit.tsx`, `world-engine-orbit-scene.ts` |
| Globe, chart and editor | `WorldEngineEditor.tsx`, `WorldEngineViewport.tsx`, `world-engine-planet-renderer.ts` |
| Generated preview | `WorldEngineGenerationPreview.tsx`, `world-engine-surface-preview.worker.ts`, `world-engine-orbit-textures.ts` |
| Infrastructure | `world-engine-orbit-buildings.ts`, `world-engine-orbit-districts.ts`, `world-engine-orbit-links.ts` |

## Visual intent

- Rivers follow valleys and meander naturally. Keep relief and rivers readable from orbit. Check day, night, poles, seams and the limb.
- Preserve road visibility. Scale settlements with population. Use surface color and lighting for small sites. Keep factory and spaceport model sizes stable and expand surrounding coloration for large populations.
- Keep the generation preview responsive and disposable. Preserve camera context through generation. Compare like-for-like seeds and lighting. Distinguish a sampled surface from the detailed result and confirmed saved state.

## Measure where it matters

For relevant milestones record the scene, hardware or browser, viewport, seed, resolution, quality level and observed result. Compare generation duration, first useful frame, interactive frame timing or memory according to the change. Label synthetic results and skipped browser checks explicitly. Triangle counts alone cannot establish frame rate.

Prefer bounded caches, background work, cancellation, progressive detail and resource cleanup. For future quality profiles preserve a high-end option and adaptive fallbacks. Check transitions and navigation back to the same selection. If WebGL fails, separate environment limits from defects and check the available fallback.
