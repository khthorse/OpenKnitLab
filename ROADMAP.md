# OpenKnitLab development roadmap · 0.2

[Handbook](docs/README.md) · [Decisions](docs/decisions.md) · [Test gates](docs/experiments.md) · [Offline workbench](website/index.html) · [Import](IMPORT.md)

**Target.** A manual Circular that can produce a fitted sock with hand finishing, then a Flatbed that can grow from a simple slider into a programmable two-bed machine. Both retain manual use. This is a gate-based plan. No physical gate is recorded as passed.

## Next bench sessions, in order

1. Confirm the original kit revision and print orientation with the [reference audit](docs/reference-audit.md). Investigate the 0.8-unit riser conflict on an axial section, including shoulder and gear float. Keep source geometry private.
2. Request [small needle samples](docs/needles.md) and a retention sample. Prioritize the CSM #7 regular family and its dial comparison. In parallel quote one flatbed main-bed family plus a secondary sample. Obtain matching rollers for any LK trial. Avoid complete sets, motor packs and complete used machines.
3. Set up the sample log, magnification and force measurement. Build envelope sketches in Onshape with independent hook-to-butt, stroke and retention variables. Run T01. Record unknowns as unknown.
4. Print the slot ladder and adjustable five-needle rig. Measure actual printed features and account for tilt. Run T02–T06. Film a working stitch from the side with contrasting yarn and a visible scale.
5. Choose the first ring only after hook, feed and loaded cam windows are known. Complete a sector and instrument the base before buying the remaining needles for **one** kit. Knit a marked control tube and retain its washed sample.
6. Complete one manually finished sock. Measure the actual wearer and compare configurations before committing to a diameter family. Repeat the slot and cam work with flatbed needles in parallel if available.

## Shared infrastructure and release decisions

| Gate | Needs | Exit evidence and purchase boundary |
|---|---|---|
| S0 · provenance | Archived source, 0.1 and extraction | 0.2 supplies [observations](docs/reference-audit.md). Confirm raw data identity at next extraction with file hashes, units, source version and scene settings. Verify rights separately for each publication |
| S1 · component envelope | Small purchased or borrowed samples | T01, lot and datums complete for one family. Purchase only metrology gaps, retainers, comparison samples |
| S2 · sliding pair | S1, same printer and orientation as intended | T02–T03, measured width range, preload, wear and force budget. Choose printed, hybrid or metal interface on that evidence |
| S3 · stitch cell | S2, feed guide, weights and smooth inserts | T04–T06, repeatable loaded clearing, capture, draw and turns. Archive event positions and force traces. Repeat S1–S3 per materially different family |
| S4 · reusable configuration | S3 and measured interfaces | Release a revisioned part and assembly drawing with datums, acceptance gauges, known failure modes and traceable test records. Preserve failed variants outside active BOM |

S0 source audit, S1 enquiries, sample log preparation, paper patterns, UI work and independent code tests can proceed together. A new original coupon does not require a finished reference assembly. S3 is the common physical bottleneck. Do not treat a successful circular coupon as a flatbed needle qualification.

## Circular track

| Stage | Prerequisites | Deliverable and stop rule |
|---|---|---|
| C0 · architecture | S0, C-specific S1 | List moving and fixed groups, establish coordinate system, resolve shim and retention. Document initial count as provisional |
| C1 · curved sector | C0, C-specific S3 | Re-run T05–T06 on actual curvature. Check entry from both sides, phase, feed and heel clearance. Purchase frame bearings, shaft and standard fasteners only after stack review |
| C2a · base and ring | C1, S4 for relevant interfaces | T07, one keyed manually driven kit, low runout, repeatable removal, no table or gear collision. Buy full count plus spares for this revision only |
| C2b · **manual MVP** | C2a | T08, continuous tube and repeatable reciprocal heel and toe, hand closure, basic cuff or hem. Useful sock without a motor, dial or digital selection |
| C3 · size family decision | C2b and target fit bands | T09, compare same envelope with a second count, selective occupation and a smaller kit prototype. Release common interface only if gain justifies it. A documented decision to keep one diameter passes |
| C4 · optional true rib | C2b plus selected interface, measured dial parts | T10, verified occupancy chart for each supported pair, cuff and reliable transition. Never make C3 expansion a prerequisite for one-diameter rib |
| C5 · assistant | C2b and E1, W1 | T12, correct round, direction, turns and corrections. May overlap C3–C4 |
| C6 · optional drive | C5, E3, W2, T15–T16 | Guarded drive with disengagement, tested stop, manual backup. Automatic straight tube first. Stop for manual shaping |
| C7 · conditional selection | Proven workload, E2, validated heel or pattern recipe | T13 and, for changing yarn, T14. Automated shaping requires turn control and feeder coordination. Full-cycle automatic trial additionally needs C6, E3, W2 |

The dial and fine-sock family are desired expansions, not dependencies of the first useful sock. Reserve mounting space at C1. A failed small-diameter test should not delay a working adult machine.

## Flatbed track · preserve this order

| Stage | Prerequisites | Deliverable and proof |
|---|---|---|
| F0 | F-specific S1–S2, study F2 and F7 in [sources](docs/sources.md) | Short straight bed, bearings, replaceable slots and free manual carriage. Record drag, rail lift, repeatable positions |
| F1 · **manual MVP** | F0, F-specific S3 | Replaceable plates, manual preselection and stable feed. T11, repeatable flat panel across a joint with working width changed by hand. Usable sample or seamed accessory |
| F2 | F1, secondary samples through S1–S3 | Coupled opposing module. T10, rib plus open tube, neutral and limited racking characterized. Only now choose full rail length |
| F3 | F2, E1, W1 | Digital knitting assistant. T12 panel, tubular and reversal scenarios, user-visible hold map, prompts and checkpoint recovery |
| F4 | F3, E2 | Removable carriage selector. T13 in both directions, restore manual by removal. Test knit versus bypass before adding tuck |
| F5 | F4 | T14 stripe changer then selected colors. Inspect floats and edge joins under stretch. Preserve manual threading |
| F6 | F5, E3, W2, T15–T16 | Powered traverse with guards, independent protection, reversible disengagement and deliberate restart. Verify on plain work before patterns |
| F7 | F6 plus separate tooling trials | Transfers, automatic shaping, wider rack travel, plating, lace and complex carrier management. Prove each new capability or leave it disabled |

## Shared work that can proceed alongside the mechanical tracks

| Stream | First milestone | Release gate |
|---|---|---|
| E1 · observe | Build counter on encoder jig with recorded traces. No actuator power | T12 for each machine after mounting. Reject ambiguous counts and stale machine IDs |
| E2 · select | After S3, characterize dummy jack and leading offsets. Compare solenoid and magnetic latch | T13 before installation and again on installed module. Reuse protocols and test harness, not assumed pitch |
| E3 · motion | Once real manual loads exist, use T15 to select drive and design protection. Bench T16 on surrogate | Qualified review of hazards and integrated T16 repeated before any intended operation |
| W1 · guide | Expand the [prompt validator](docs/software.md) into recipes, bed visualization, replay and pause journal | Reject unsupported actions and require manual confirmations. Simulate resets, reversals and occupied-needle errors |
| W2 · execute | Compile supported passes to bounded local batches, calibrated offsets and safe stop boundaries | Hardware-in-loop with no connected drive first. Reject stale plans, loss of phase, unknown configuration and unsafe continuation |
| Education | Keep Learn, Explorer, Needles, Designer, Calculators, Build Guide, Engineering and Roadmap accessible through handbook and workbench | Source IDs, diagram class, mobile and offline checks on every release. Future Explorer reads local user-selected geometry, Designer exports only validated parameter sets |
| Manufacturing | Maintain Onshape master datums, configuration IDs, drawings, BOM, material, orientation and assembly sequence | Second builder can reproduce alignment and replace wear parts using known gauges. Record change impact and rerun affected T gates |
| Test archive | Raw captures, CSV records, swatches, failed specimens, instrument IDs and calibrated limits | Every design change links to a run or remains proposed. Publish only cleared data, redact personal measurements |

## Risks that change the plan

A part going out of supply reopens S1. Inadequate plastic web or wear calls for a different pitch or metal guide, not arbitrarily tighter printing. Excessive dial congestion favors a hung hem or double-bed tube. Cam force spikes near reversal block motor sizing. An unobservable needle state blocks automatic continuation. A selector that cannot recover between sites limits speed or requires another path. Cost and handling time of a second kit must be compared with the easier count swap. Record a decision even when a trial rules out a favored option.

See the [ranked research backlog](docs/decisions.md). No actuator per site, finished machine purchase, automatic cast-on, fully automatic toe linking, production batch, public CAD release or unattended knitting is on the critical path.
