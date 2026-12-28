# One knitting intent, two execution paths

Read the [Knitout v2 specification](https://textiles-lab.github.io/knitout/knitout.html), especially Operations and logical yarn carrier position, alongside [S2–S4](sources.md). Treat Knitout as the first interchange candidate. This release supplies an illustrative subset validator, not a second language, translator for arbitrary Knitout or machine driver.

## Preserve topology before scheduling

| Layer | Responsibility | Reject or pause when |
|---|---|---|
| Garment recipe | Measured gauge, finished measurements, ease, repeat, heel recipe and finishing | Unknown sample or count conflicts |
| Knitout input | Header, carriers, knit, tuck, miss, direction, bed, rack, transfer, split and drop semantics | Unsupported opcode, extension, direction, sliders or carrier list |
| Loop and yarn state | Live ordered loops by site, yarn identity, carrier side, floats, edge connections and destination occupancy | A donor is empty, a parked site would be knitted, a carrier would cross the wrong edge |
| Machine plan | Expand to physical passes, select before cam, check hold masks, active ranges, module IDs, cam settings and direction | Bed collision, no route or parking space, excessive tuck, unverified timing or capability |
| Execution | Show manual actions with acknowledgment or stage validated, bounded local segments | Unknown phase, unconfirmed manual step, mismatch between installed hardware and profile |

Knitout names needles such as f1, b1 and sliders fs1, bs1. Plus means right on the linear convention. A knit replaces previously held loops with a new one for a supplied yarn. A tuck adds to the stack without clearing. A Knitout miss moves logical carriers with no new loop. A physical bypass may require **no** explicit miss instruction. Do not conflate that carrier motion with holding over multiple rows. Empty carrier sets have special semantics. The demo rejects them. A rack shifts relative bed alignment. Transfer moves loops to the receiving bed. A split can transfer old loops while making a new one. Carrier in/out and hook operations have hardware-specific consequences. Never ignore an unrecognized extension.

**Circular adaptation.** Cut an imaginary seam just before slot 0, map an explicitly declared contiguous front strip f0…f(N−1) to slot indices and track a signed unwrapped course coordinate. Choose plus as increasing physical slot order in the machine profile, independent of apparent crank direction. Crossing from N−1 to 0 in plus is a wrap only in a declared circular pass. Keep carrier continuity across the seam. Back bed cannot silently mean dial. Map each dial slot and permitted transfer pair explicitly, because a 30 dial and 60 cylinder are not one-to-one. Reject uncharted wraps, implicit carrier kickbacks, nonzero rack and unsupported bed operations. A short row is a pass with a start, end and turn treatment, not a modulo accident.

**Flat adaptation.** Index x increasing to the operator's right on both beds. Maintain origin, signed direction and number-to-slot mapping independent of which side is observed. Partition by feasible route and carrier motion. Validate that return across a bed will not knit live needles unintentionally. A two-pass tube, a paired color row and two plain rows all have two traverses and different topology.

### A testable first slice

[Example file](../data/sample.k) assumes three loops already on f1–f3 and carrier 1 already engaged at the left. It is a fragment, not a cast-on. Run `node tools/preflight.js` from the release root. It reads [example capabilities](../data/machine-profiles.json), rejects unadvertised actions and emits human prompts only. The profile deliberately supports a narrow continuous front-bed pass. An xfer must fail even if the operator owns a transfer tool. Only an independently planned manual handoff with explicit prompts can make such a job feasible. No automatic fallback should change the garment.

For actual use, show the bed map at each step using numbers and state symbols, arrow and selected color, a pre-pass checklist and expected end count. For example, on a validated half-heel step show “Keep instep 0–29 parked. Bring the next listed heel needle to hold. Confirm turn wrap and heel weight. Move to the marked left boundary.” The recipe supplies exact indices. An automatic backend expands that same step into selector changes at calibrated positions and monitored feed commands only if the hardware has such routines. Hand grafting still requires a human checkpoint.

### Pause, loss and recovery

* Persist recipe and source hashes, machine and kit revision, yarn lot and cam setting, swatch ID, index calibration, pass/cycle, completed operation frontier, direction, live loops, holds, racking, carriers and current action receipts. Keep raw events separate from acknowledged progress. Use atomic snapshots with a prior known-good copy.
* Plan a pass before motion. Journal entry and exit evidence. Commit only after full sensor progression and explicit manual acknowledgments. Checkpointing after a full round is simpler than recovering an unobserved half-row.
* On partial travel or power loss assume the fabric has changed. Do not replay the previous command. Retract only by a verified recovery procedure. Inspect needles, slack and parked carriers, undo to waste yarn or a recoverable boundary if necessary. Re-reference without traversing live work unsafely, compare configuration and require a deliberate resume.
* Test with recorded encoder traces, missing packets, duplicate acknowledgments, reverse travel and a simulated jam. Rendering a chart or passing syntax does not establish mechanical executability.
