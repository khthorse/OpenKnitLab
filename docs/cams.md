# Cams and selection · designing the motion before the surface

[Needle interfaces](needles.md) · [Motion lab](../website/index.html#cam) · [F2, F7, K2, P1, N8](sources.md)

![Preselection, clearing, draw and bypass](graphics/cam.svg)

A carriage moving across stationary slots brings successive sections of an inclined guide to a needle butt. Since the bed prevents sideways travel, the contact force advances or withdraws the needle along its slot. In a cylinder, unwrap the path at the **butt contact radius**. The relevant independent variable is relative distance past the cam. Time follows from speed. A plot of butt-center displacement is not a cut line for a cam.

### Design backwards from a loop

| Region | Functional boundary to measure | What a failed test looks like |
|---|---|---|
| Approach | Retainer leaves butt inside a capture band with room for backlash. Separate parked butts from entry mouth | Butt hits nose, lifts under plate or falls into wrong lane |
| Advance | Sufficient stroke to move old loop behind open latch under load | Old loop rides up or collects an unintended tuck |
| Dwell and feed | Hook accessible, latch open, guide clears both advancing and adjacent descending needles | Split, missed or double-fed yarn |
| Return | Old loop closes latch after yarn entry, passes over hook without catching | Yarn pushed out, hook catches old loop or latch bends |
| Draw | Hook retracts below knock-over datum by tested amount. Adjacent loops and take-down must cooperate | Hard crank, loose ladders, uneven lengths |
| Recovery | Stable rest position before next station or reversal | Return strike, selector not reset, accidental second entry |

**Three routes.** Knit clears and draws. In a partial-rise tuck path the hook receives yarn without releasing the previous loop. In a miss route the needle keeps its loop outside yarn capture. A high parked path can also accumulate yarn if a feeder crosses it. LK150 tuck is an example of a different implementation. Do not map a cam height to an operation without the relative old-loop and yarn positions. An inactive empty needle must stay clear of all three working routes.

**Directional operation.** Draw a contact table in both travel directions. A reversible design needs a working approach, feed and exit in that order each way. A one-way insert traversed backwards can present a steep exit as an entry. Try a mirrored pair with direction-dependent gates or counterweighted lifts, common draw adjuster with bounded end stops, and a feeder whose leading offset changes at reversal. Reverse only in a defined clear zone until partial-turn behavior is validated. Check that the shift cannot split neighboring butts into contradictory tracks.

### A defensible first motion model

Let x be relative progress in mm, y axial displacement in mm increasing toward clearing. On a segment of length L and signed height h use u = (x − x₀)/L between 0 and 1 and

```
S = 10u³ − 15u⁴ + 6u⁵
y = y₀ + h S
dy/dx = (h/L) 30u²(1−u)²
d²y/dx² = (h/L²) 60u(1−u)(1−2u)
velocity = v dy/dx
acceleration = v² d²y/dx² + a_path dy/dx
```

The lab uses 10% entry dwell, 30% rise, 10% high dwell, 35% descent, 5% bottom dwell and 10% return to baseline. Rise H and draw D are independent. The descent height is −(H+D). Constant v in mm/s, so a_path is zero. These fractions are illustrative. The polynomial joins dwells with zero slope and acceleration, but jerk need not join smoothly. Max slope magnitude = 1.875 |h|/L and max curvature term |y″| = (10/√3) |h|/L². Doubling speed doubles needle speed and quadruples the constant-speed acceleration. A short return can dominate a design.

For a circular track x = Rθ with θ in radians, v = 2πR rpm/60. If R halves and angular extent stays fixed, L halves. Same stroke then doubles slope. At constant rpm the segment time stays the same. At fixed surface speed acceleration demand quadruples. Keeping developed length instead requires twice the angle. Reserve space for carrier, selection, gates, adjustment, resets and clearance between stations. For q identical evenly spaced systems require q × (working length + reserved length) ≤ 2πR as a first layout screen. Check each contact radius separately. A dial needle has its own radial travel, butt radius and timing.

### From diagram to hardware

1. Measure butt profile, corner radius, contact height and maximum tilt. Sweep the real profile through y(x). Offset on the normal for a circular follower. For a rectangular butt take the swept envelope of the actual rounded rectangle. Offset both working faces for proven running clearance. Inspect for undercuts, pinching, unguided gaps and local radii smaller than the follower. In a curved ring sweep in 3D before checking axial profiles.
2. Provide a tangent lead and room for entry dispersal. Control both advance and return or document the preload maintaining contact. Limit a movable stitch cam to positions with continuous entry and exit. Calibrate its engraved settings by measured yarn per stitch, not screw turns alone.
3. Ideal sliding geometry with α = arctan |y′|, resisting axial load F and no friction gives normal force F/cos α and travel resistance F tan α by virtual work. With Coulomb friction μ on a single rising face the elementary wedge approximation is F(tan α + μ)/(1 − μ tan α) where the denominator is positive. This ignores butt bending, slot reactions, impact, stick-slip, lubrication and yarn dynamics. Do not extrapolate near a vanishing denominator. Large slope and friction drive reactions up. A softer insert is useful only if it does not embed chips or deform.
4. Convert moving mass × acceleration to force using metres and seconds. For simultaneous contacts, sum instantaneous tangential resistance × local radius and add bearing/gear losses. Use measured peaks from a slow force gauge and moving torque trace for sizing. A single needle peak multiplied by total needle count is generally the wrong load case.
5. Start with visible, replaceable, deburred inserts on stiff backing. Record printer orientation, measured profile error, seams and surface finish. Compare a dry compatible guide with a documented lubricant on coupons before yarn contact. Avoid capturing fibers. Move to polished metal wear strips if force drift, grooving or heat exceeds the trial budget.

### Select before loading

A manual needle pusher changes the entry line. A reusable selector can instead press a jack into a groove so its butt clears a raising cam, or release one into an active lane. The main cam supplies the knitting work. A latch or detent must carry the decision until the butt is committed. One temporary bit enables two paths. Three simultaneous outcomes need more states, two stages or several passes. A hold mask must survive across rows independently of the per-pass choices.

Mount a test selector ahead of the working cam with a return mechanism behind it. Reverse using a second leading unit or move the selector to the other side while parked. Define lead ℓ from decision point to cam commitment. Each site arrives every p/v seconds but physical contact may last only w/v with window w < p. A large ℓ can hide pipeline latency. It cannot fix a mechanism that cannot reset before the next needle. Measure settle **and** release, jitter and heat at alternating bits. A cam gate spanning several butts cannot independently switch all of them. Use a narrow unloaded jack station, verified registration and positive state readback if practical.

### Five-slot observatory

Fix five parallel slots with the middle three fully supported by neighbors. Use a bolted retainer, movable knock-over edge, indexed draw insert, adjustable two-axis feed eye and dead-weight take-down with a catch. Guide the slider on two bearings or a datum rail and floating stabilizer. Backlight a contrasting old loop, add a displacement scale and record both directions. First pull an unloaded needle, then run a single restrained loop, then five linked loops. Inspect at the boundaries above after every change. A short straight rig resolves stitch sequence, not ring curvature. Repeat the same contacts on an arc sector before full rotation. See [T01–T06](experiments.md).
