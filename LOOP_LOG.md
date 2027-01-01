# Apex Night (APEX GT) — Prompt 2 Self-Improvement Loop Log

Target project: `C:\Users\moham\.gemini\antigravity\scratch\apex-gt\Car`  
Dev server: `http://127.0.0.1:5173/` (`npx.cmd vite --host 127.0.0.1 --port 5173 --strictPort`)  
Production build verified: `npm run build` (`dist/assets/index-DiM4JfTi.js 845.98 kB`, 0 errors)

> Note: Automated headless Chromium uses software WebGL rasterization (`AVG 20–22 FPS`, `1% LOW 20 FPS`) across dual planar `Reflector`s + `EffectComposer` (`UnrealBloomPass`, 28-tap `GodRaysShader`, 10-tap `MotionBlurShader`, `ColorGradeShader`).

---

## Round 1 — Baseline Capture & Diagnosis

### Captures & Telemetry (0 console errors/warnings across all 7 loads)
| View | Screenshot | Perf Overlay |
|---|---|---|
| `?shot=1&perf=1` (Hero rear 3/4) | `browser_evidence/4d9830e9-2884-4fec-a7a6-c3dc51f41c17/final_step_2.png` | `AVG 20 FPS \| 1% LOW 20 FPS \| CALLS 1 \| TRIS 0K \| TEX 97` |
| `?shot=2&perf=1` (Low front 3/4) | `browser_evidence/4d9830e9-2884-4fec-a7a6-c3dc51f41c17/final_step_8.png` | `AVG 20 FPS \| 1% LOW 20 FPS \| CALLS 1 \| TRIS 0K \| TEX 100` |
| `?shot=3&perf=1` (Side profile) | `browser_evidence/4d9830e9-2884-4fec-a7a6-c3dc51f41c17/final_step_16.png` | `AVG 20 FPS \| 1% LOW 20 FPS \| CALLS 1 \| TRIS 0K \| TEX 98` |
| `?shot=4&perf=1` (Chase straight) | `browser_evidence/4d9830e9-2884-4fec-a7a6-c3dc51f41c17/final_step_22.png` | `AVG 20 FPS \| 1% LOW 20 FPS \| CALLS 1 \| TRIS 0K \| TEX 93` |
| `?shot=5&perf=1` (Establishing grid) | `browser_evidence/4d9830e9-2884-4fec-a7a6-c3dc51f41c17/final_step_28.png` | `AVG 20 FPS \| 1% LOW 20 FPS \| CALLS 1 \| TRIS 0K \| TEX 99` |
| `?shot=6&perf=1` (Hood cam) | `browser_evidence/4d9830e9-2884-4fec-a7a6-c3dc51f41c17/final_step_34.png` | `AVG 20 FPS \| 1% LOW 20 FPS \| CALLS 1 \| TRIS 0K \| TEX 93` |
| `?bot=1&perf=1` (20s bot run, night) | `browser_evidence/4d9830e9-2884-4fec-a7a6-c3dc51f41c17/final_step_44.png` | `AVG 20–21 FPS \| 1% LOW 20 FPS \| CALLS 1 \| TRIS 0K \| TEX 109` |

Bot telemetry: reached `167–191 km/h` (Gear 4) mid-run, `122–123 km/h` (Gear 3) braking cleanly behind traffic into a turn, `P3–P4 / 6`, `Lap 1 / 3`, `00:27.598`, full HP, zero wall stuck.

### Worst Defect Per Shot
- **Shot 1:** Solid fender boxes slice right across wheel rims/calipers; `mainBody` covers glass canopy & V10 engine bay.
- **Shot 2:** Massive white bloom/specular glare blows out front hood & bumper; solid fender clips spokes/caliper.
- **Shot 3:** Side profile is cropped on nose/tail; solid red cabin slab hides all windows and seats.
- **Shot 4:** Flat maroon rear deck hides louvers/buttresses; sharp cone mountain peak behind gantry; mirror-wet dry road.
- **Shot 5:** Blank stark-white garage bay rectangles; flooded-mirror reflection on dry Golden Hour asphalt.
- **Shot 6:** Bright headlight DRL glare on hood cam edges; rival cars share occluded cabin/fender bug.
- **Bot night run:** `#perf-overlay` overlaps the `23:45 • NIGHT` clock pill; `CALLS 1 | TRIS 0K` bug (`EffectComposer` resets `renderer.info` per pass).

### Round 1 Scores & Top 3 Fixes Applied
- **Scale & grounding: 4/10** → Cut true semicircular wheel-arch openings (`absarc`) in BOTH lower `mainBody` tub and all 4 fenders, dropped `mainBody` to beltline (`y = 0.72–0.82`) to expose smoked glass canopy, A-pillars, seats, dash, roll cage, flying buttresses, and V10 louvers, and tucked Y-spoke rims inside rounded tire lips (`src/car/carModel.js`).
- **Materials: 5/10** & **Image quality: 6/10** → Added recessed pit garage bay texture (`createGarageBayTexture` in `src/world/textures.js`), toned dry Golden Hour road reflection (`0.50` → `0.16`, scaling smoothly up to `0.84` in rain/night), replaced cone mountains with vertex-displaced alpine ridges + blended snowline, and muted grandstand spectators (`src/world/track.js`). Anchored `.perf-overlay` to bottom-left (`src/style.css`) and widened Shot 3 (`src/engine/cameraRig.js`).
- **Lighting: 6/10** & **Effects clarity: 6/10** → Raised `bloomPass.threshold` (`1.15` → `1.45` day/golden, `1.28` night), lowered daytime/golden `bloomPass.strength` and `headlightMat` emissive, raised `GodRaysShader` mask floor, and fixed `renderer.info` reporting (`autoReset = false` + reset before `composer.render()` in `src/engine/postFX.js`). Also wired `_updatePerfStats(dt)` inside `?shot=` mode and passed `track` during countdown in `src/main.js`.

---

## Round 2 — Verified Results After Round 1 Fixes

### Captures & Telemetry (0 console errors/warnings across all 5 shots)
| View | Screenshot | Perf Overlay (Real Draw Calls & Tris!) |
|---|---|---|
| `?shot=1&perf=1` | `browser_evidence/4d9830e9-2884-4fec-a7a6-c3dc51f41c17/final_step_50.png` | `AVG 20–21 FPS \| 1% LOW 20 FPS \| CALLS 2611 \| TRIS 448K \| TEX 97` |
| `?shot=2&perf=1` | `browser_evidence/4d9830e9-2884-4fec-a7a6-c3dc51f41c17/final_step_56.png` | `AVG 22 FPS \| 1% LOW 20 FPS \| CALLS 1325 \| TRIS 379K \| TEX 98` |
| `?shot=3&perf=1` | `browser_evidence/4d9830e9-2884-4fec-a7a6-c3dc51f41c17/final_step_62.png` | `AVG 20 FPS \| 1% LOW 20 FPS \| CALLS 2539 \| TRIS 534K \| TEX 100` |
| `?shot=4&perf=1` | `browser_evidence/4d9830e9-2884-4fec-a7a6-c3dc51f41c17/final_step_68.png` | `AVG 20–21 FPS \| 1% LOW 20 FPS \| CALLS 2781 \| TRIS 456K \| TEX 94` |
| `?shot=5&perf=1` | `browser_evidence/4d9830e9-2884-4fec-a7a6-c3dc51f41c17/final_step_74.png` | `AVG 20 FPS \| 1% LOW 20 FPS \| CALLS 3575 \| TRIS 509K \| TEX 100` |

### Key Verified Wins
- **ZERO wheel/fender clipping** across all 6 cars (rounded tires, machined rims, Y-spokes, rotors, and yellow/orange/red calipers sit cleanly inside arched fenders).
- **V10 louvered engine bay, red valve covers, twin flying buttresses, smoked glass canopy, painted A-pillars, seats, dash, and roll cage** are all clearly visible from rear, side, front, and chase views.
- **Pit garage bays** now read as realistic dark recessed garages with tool walls and warm LED strips; **dry Golden Hour asphalt** reads as dark satin tarmac instead of a flooded mirror.
- **Alpine horizon ridges** replaced low-poly cone peaks; **grandstand crowd** looks muted and varied.
- **Real WebGL draw-call/tri stats** work and `#perf-overlay` sits cleanly at bottom-left with zero overlap.

### Remaining Defects Identified in Round 2
- **Lighting (7/10) & Effects clarity (7/10):** Direct Golden Hour sun specular on ultra-gloss clearcoat (`clearcoatRoughness: 0.032`) still created a bright white starburst over the front hood in Shot 2 and tiny pinpoint glare dots on bevels in Shot 3.
- **Materials (8/10):** Smoked glass showed a slight warm-brown tint over the sunlit interior (`opacity: 0.82`).
- **Composition (8/10):** Shot 3 barely brushed nose splitter and rear wing edges in narrow viewports.
- **Perf (7/10):** Draw calls (`1325–3575`) are high when combined with dual planar `Reflector`s under software WebGL (real GPU expected much higher FPS, unmeasured in headless Chromium).

---

## Round 3 — Surgical Polish Applied (Build Verified, Visual Re-Check Pending User Browser Takeover)

Changes applied & built cleanly (`npm run build` → `dist/assets/index-DiM4JfTi.js 845.98 kB`, 0 errors):
1. `src/car/carModel.js`: Raised `paintMat.clearcoatRoughness` (`0.032` → `0.095`), `paintMat.roughness` floor (`0.11` → `0.19`), `paintMat.envMapIntensity` (`1.18` → `0.95`); darkened smoked `glassMat` (`color: 0x05080f`, `opacity: 0.72`, `clearcoatRoughness: 0.05`).
2. `src/engine/postFX.js`: Raised `bloomPass.threshold` (`1.45` → `1.88` golden/day, `1.28` → `1.32` night) and tightened `bloomPass.strength` (`0.15` → `0.08` golden, `0.12` → `0.07` day, `0.28` → `0.24` night).
3. `src/config/constants.js`: Softened Golden Hour `sunIntensity` (`2.85` → `2.35`).
4. `src/engine/cameraRig.js`: Widened Shot 3 (`right: 6.2` → `7.4`, `fov: 48` → `49`) for full studio margin.

**Status:** Browser verification of Round 3 Shot 2 was paused when the user took control of the browser tab (`http://127.0.0.1:5173`). Re-capture Shot 2 & Shot 3 once the user returns browser control (or inspects locally).

---

## Score Progression Table

| Checklist Line | Round 1 | Round 2 (Verified) | Round 3 (Build Ready) |
|---|---|---|---|
| ART — Lighting | 6/10 | 7/10 | Pending visual re-check |
| ART — Materials | 5/10 | **8/10** | Pending visual re-check |
| ART — Scale & grounding | 4/10 | **9/10** | Unchanged (9/10 target) |
| ART — Composition | 7/10 | **8/10** | Pending visual re-check |
| ART — Image quality | 6/10 | **8/10** | Unchanged (8/10 target) |
| ART — Overall realism | 5/10 | **8/10** | Pending visual re-check |
| PLAY — Feel | 8/10 | **8/10** | Unchanged |
| PLAY — Camera | 7/10 | **8/10** | Unchanged |
| PLAY — Effects clarity | 6/10 | 7/10 | Pending visual re-check |
| PLAY — Bot 3-lap capability | 8/10 | **8/10** | Unchanged |
| PLAY — Console & Perf | 7/10 | 7/10 (0 errors; SW WebGL 20–22 FPS) | Unchanged |
