# Decision register and research backlog

**Agreed** records a user direction. **Verified** applies only to a directly checked source statement or file observation. **Derived** requires explicit inputs and equations. **Proposed** awaits evaluation. **Unresolved** lacks evidence. **Deferred** is outside the current gate. Reserve **Experimentally verified** for a signed physical record with setup and limits. There are none in 0.2. A decision can be agreed while its performance remains unknown. Source IDs refer to the [index](sources.md). T IDs refer to the [laboratory](experiments.md).

| ID and status | Problem → choice | Alternatives and reason, including evidence | Cost or disadvantage | Dependency and validation |
|---|---|---|---|---|
| D01 Agreed | Different use cases → Circular first, Flatbed more advanced | One universal platform compromises both. User brief §§3, 8–9 | Two mechanical systems | Reuse data and instruments. Demonstrate both MVPs |
| D02 Agreed | Supply → distinct commercial needle families allowed | A single type or making needles conflicts with geometry and sourcing. N3, N6–8 | More stock keeping | T01–T05 by family |
| D03 Agreed | Maintainability → manual first and always available | Motor-only loses tactile debugging and recovery. Brief §§3, 11 | Disconnect and manual access | T08, T11 and T16 |
| D04 Agreed direction | Circular → stationary cylinder and moving collar baseline | Turning cylinder viable C7. R1 aligns with original approach | Feed and cam move together | C1, T07 and T08 |
| D05 Agreed investigation | Multiple sizes → matched sets on common drive | Fixed envelope, skips, changed reach or flatbed. H3 and C3–C6 support alternatives | More alignment and spares | T09 may reject multiple diameters |
| D06 Proposed | Drive connection → separate common annulus with keyed adapter | Integrated teeth reduce parts, alter tolerances. R1 and mesh study | Compliance and backlash | T07, T15 under reverse load |
| D07 Deferred | Repetitive selection → carriage-mounted reusable actuator first | Per-needle actuation multiplies wiring and crowded parts. P1, K2. Simple circular heels are quick by hand | Timing and direction calibration | T12–T13, a real pattern workload for C |
| D08 Agreed | Flatbed order → manual slider, positioning, second bed, assistant, selector, yarn, motor, advanced | Automating early obscures mechanical faults. User §9 | Slower arrival at unattended features | F0–F7 in order |
| D09 Unresolved | Gauge and scale → compare actual swatches | 4.5, 6.5 and other pitches have different supply and fabric trade-offs, F1, F4 | More coupons | T01–T05, T09–T11 before full width |
| D10 Proposed | Parametric workflow → Onshape named interfaces, neutral STEP review | Fusion remains useful. User CAD preference. Avoid mesh-derived dependencies | Configuration control and access rights | Independent scale check and second print |
| D11 Proposed | Program representation → evaluate Knitout v2 and machine profiles | A new standard would duplicate topology work, S1. Simple chart alone misses carriers | Circular adapter and capability checks | W1–W2 and rejection tests |
| D12 Agreed direction | Control → separate UI, local scheduler and independent protection | UI-driven motion lacks bounded response. Brief §11, E4 | Additional hardware and fault tests | T12–T16 and qualified assessment |
| D13 Unresolved | Ribber → match dial, needle, cam and phase per set | Same-slot gives options C1. Half-count simpler C8. Hung hem alternative H2 and F2 | Radial space and manual transfers | T01 and T10, check garment transitions |
| D14 Deferred | Sharing → no third-party assets in release | Derivatives require attribution and licence review R1, R3 | Less immediate CAD access | Audit original rights and decide new licences |
| D15 Proposed | Construction → printed modules, metal localized by evidence | Fully machined bed may improve wear but costs more. R1 notes deformation risk | Differential wear and assembly | T02–T03 and T11 |
| D16 Unresolved | Cuff and toe → manual finish initially | Dial, laddered rib, hung hem or automatic linking | Time and stretch trade-off | T08–T10 and fit on intended form |

## Corrections to the planning record

* A dimensioned bounding box is not a working fit. The named riser conflicts with both geometric sources. The 67-object extraction includes alternatives, not 67 simultaneous moving parts.
* No single “gauge” converts 12 ga supplier labels, mm slot spacing and stitches per cm. The 0.1 example's 57.96 target is valid, but changing to 60 changes the actual ease. The earlier HTML implicitly used whole steps on several fractional measurements and could describe alternates for an odd ring.
* Position D on the LK150 does not always mean hold. A single bed can make rib by hand re-forming, even without a supported add-on bed. The SK160/SR160 and SK860 suffix claims are not verified purchases.
* Small commercial socks are documented. A 36 Compound pattern does not establish current 36-slot availability on a named machine. Diameter and open space still matter at the knitting station.
* The old #7 to Leva and #1 to Bera mappings remain community leads. LK bare needles need a top. Do not infer a compatible replacement from a lookalike or cut a Brother needle based on a different project.
* Reverse travel alone cannot reverse the stitch face. A passing carrier and a parked needle may interact. Selection and yarn management must be modeled together.
* Availability on a public site is no licence clearance. The archived V2 licence is verified, with noncommercial restrictions.

## Ranked unresolved research

| Priority | Evidence to obtain | Decision unlocked |
|---|---|---|
| P0.1 | Confirm current V2 hardware list, spring, regular hook and sample lots with seller. Verify total Norwegian cost | D02, first coupon |
| P0.2 | Check original extraction input hash, mating surfaces, riser thickness and true slot datums. Measure lost motion at gear, collar and carrier stops | D04, D06 |
| P0.3 | Determine useful clearance, latch phase, cam wedge load, slot wear and stable draw with chosen yarn | S3 and component release |
| P1.1 | Locate a documented 36 Compound cross-section and matched child measurements. Run controlled washed-tube comparisons | D05, D09 |
| P1.2 | Match SK160 mounting hardware to primary accessory parts lists. Establish whether SR160 exists, distinguish SR860 variants, identify Artisan 63-70 and exact Brother KR connector and needle parts. Revisit disassembly footage | D09 and F2 |
| P1.3 | Verify ribber direction drive and latch release, half- and same-slot charts, transfer timing and bed gap | D13, T10 |
| P2.1 | Log peak speed, encoder error, jack timing, force and duty. Compare delay including release and selection reset | E1–E3 |
| P2.2 | Map short-row carrier paths, end stops, seam and interrupted pass recovery to real hardware. Determine release safety and legal requirements | W2, D12 and D14 |

When revising a decision add date, reviewer, test ID, superseded ID and remaining limitations. Never overwrite an adverse result.
