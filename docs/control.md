# Electronics with a mechanical fallback

[Selector timing](../website/index.html#time) · [Evidence E1–E4, K2, P1](sources.md) · [Software contract](software.md)

![Three operating modes and independent protection](graphics/control.svg)

## Boundaries

| Mode | Operator, controller and machinery |
|---|---|
| Manual | Power off, motor disconnected mechanically, selector parked in a positive neutral or removed, position marks and manual controls usable. Guards for gears and unused travel remain |
| Assisted | Person drives. Position and direction produce prompts. First release has no actuation. Later enable a separately tested low-energy selector only within its validated speed and position window |
| Powered | Crank removed or safely disengaged. Guarded motion, independent protective chain, local sequencing and physical start required. Display cannot enable torque alone |

A manual operator can outrun an actuator and cannot be stopped reliably by a UI. In assisted mode stop issuing new selections on ambiguity, alarm and require reconciliation. Prove what a de-energized selector does to the next approaching butt. Spring return into an occupied lane could itself cause damage. Prefer a geometry that remains mechanically safe at any intermediate state.

### Signal and power architecture, proposed

```
rotary A/B + index OR linear A/B + reference → hardware count and capture
feed eye + yarn load + motor current + actual position → local fault logic
validated job buffer → position scheduler → selector driver → state feedback
                                       → feed changer → carrier proof
                                       → motion request → drive → coupling
local state + event journal ↔ framed wired link ↔ UI, recipes, diagrams
guard + emergency stop + restart interlock → independent protective system
                                         → assessed safe drive/actuator state
```

Feed logic and power branches separately from a suitably protected supply, sized after peak loads are known. Separate high-current returns from sensor references, provide compatible level translation, cable restraint, fusing, noise suppression and test points. Use a rated driver with safe default state for inductive loads. Measure coil current and release with its actual clamp. A simple freewheel diode can slow release. Check coil temperature and stall current at worst intended duty. Use keyed plugs with machine ID, ground, supply class and signal voltage specified per revision. Keep electrical details provisional.

## Position is a measurement

* Circular. Measure **relative** cylinder/cam motion as close to the working member as possible. A crank sensor upstream of backlash loses phase on reversal. Record quadrature count C per relative turn after decoding, index offset zero and sign. Site coordinate = signed unwrapped counts × N/C plus calibrated offset. Use modulo only to address the slot, retaining lap and direction. Compare measured index interval with C. Accumulate fractional phases without rounding each step. Verify bidirectional calibration with known slot marks.
* Flat. A linear strip and reader see actual carriage motion. Motor steps or pulley counts miss slip. Define pitch p, calibrated counts per mm q and first needle reference x₀. Site coordinate = (counts/q − x₀)/p. The leading selector and trailing knitting cam need separate offsets for each direction. Isolate one physical needle and record events on slow video. Repeat under load. Measure both ends and segment joints.
* Count a panel pass only after entering from the expected side, traversing the active envelope in order and clearing its far boundary with the **last required cam**. Reversals inside the envelope are partial or fault events. For a tube pair two complementary half-passes. A circular index crossing alone is not a full lap. Require ordered progression through sectors and an armed re-entry. During a heel use the specified short range and turn state. Exercise sensor bounce and oscillation over zero.
* If count error, backlash, rail error, timing uncertainty times speed and actuator scatter sum to the available phase guard or more, inhibit. A pitch has a theoretical arrival interval of 1000p/v ms on the bed or 60000/(N rpm) ms on a cylinder. Example 72 at 10 rpm gives 12 sites/s, 83.33 ms/site. A 45% usable window gives only 37.5 ms. The lead distance determines how far ahead to buffer. Actual window must be measured.

## Controller selection comes after measurement

| Candidate | Reason to evaluate | Proof required |
|---|---|---|
| ESP32 family | E1 describes quadrature decoding via PCNT and filtering on ESP32. Convenient for a connected assistant | Check exact variant, counter limits and overflow extension, interrupt jitter with radio traffic, pin allocation |
| STM32 family | Timer encoder modes on suitable parts, hardware capture and compare options, E3 | Verify exact timer routing, filter delay, simultaneous channels and worst interrupt latency |
| RP2040 | E2 lists eight PIO state machines. Could offload edge capture and pulse generation | Write and test count logic, FIFO overflow handling and clock-domain timing. Validate flash and UI interference |

Prefer a small local scheduler with pre-buffered segments. UI may be a laptop, simple display or separate board. Start with USB serial and versioned length-framed messages containing type, sequence, job ID, payload and checksum. Acknowledge configuration hashes, deduplicate retries and reject stale epochs. Use heartbeat timeouts. Later compare differential RS-485 or CAN for cable length and electrical noise. Timing-critical pulses never wait on a wireless link. The assistant can tolerate a slow display. It cannot correct missing edges by guessing.

### Sensors and actuators to qualify

| Function | Options and failure case | Measurement |
|---|---|---|
| Reference and end travel | Optical flag or Hall target for index, positively located end reference. Dust, loose magnet or blocked flag | Repeatability both ways, edge jitter, disconnection. Separate protective limits as required |
| Yarn | Movement wheel or optical interrupter plus tension arm/load cell. Stationary yarn can be normal at reversal | Calibrate force along actual path with known loads. Gate no-motion by expected yarn consumption. Test slack, lint, snag, break and empty cone |
| Selection | Small solenoid with return spring, magnet holding a moving jack, rotary gate or servo for slow persistent selection | Measure loaded response, reset, residual magnetism, skipped sites, noise and rise in temperature. A servo that misses one pitch may still switch a whole row |
| Traverse | Stepper with feedback for low speed vs closed-loop servo for wider torque-speed range. Both need ratings and current limiting | Measured speed/force curve, acceleration, thermal duty, transmission losses, reflected inertia and stopping distance |
| Jam detection | Compare commanded progress, measured position, current and expected load. Stepper current may remain regulated while stalled | Establish force distributions at start, plain, reversal and rib, detect excess lag or load trend. Never rely on current alone |

For a belt pulley, shaft torque before reduction is approximately carriage force × pitch radius plus acceleration terms. In consistent SI units required linear force includes m a, sliding friction and needle reactions. A first stop-space estimate is v times latency plus v²/(2 × verified deceleration magnitude). Include overrun uncertainty and validate worst load. It cannot determine a protective separation by itself.

## Local state machine and safety gates

```
Power-up → outputs inhibited → identify kit → manual or reference
Reference → ready → assisted tracking → complete / pause / reconcile
Ready + valid job + protection healthy + deliberate start → powered run
Run → planned boundary stop → verify physical state → ready
Any discrepancy → inhibit new commands → assessed stop → latched fault
Fault → isolate before intervention → inspect and reconcile → reset → reference
```

Protection must also act when the MCU or UI is frozen. Identify exposed hooks, carriage crush zones, spring release, pulling rollers, rotating crank, nip points, falling weights, heated drivers and unexpected restart. Guard or enclose gears and ends, capture weights, restrict access to moving needles and use an appropriate interlocked enclosure for automatic testing. For each hazardous motion establish whether coast, braking or retained support is safe. A sudden power cut can drop a load. Design protective control and stop hardware against a documented risk assessment with competent review. Emergency stopping supplements guarding. Reset or power restoration must not initiate motion. Isolate energy, verify standstill and secure stored loads before clearing a jam. Never use a finger as a jam fixture.

The first powered experiment is an isolated restrained drive with a dummy load. Verify protective devices, cable faults, restart prevention and measured stopping envelope before coupling the machine. No claim of a safety performance level, conformity, unattended readiness or authorization for sale. [HSE machinery guidance](https://www.hse.gov.uk/work-equipment-machinery/introduction.htm) supports the general precautions. Establish current Norwegian requirements before release.
