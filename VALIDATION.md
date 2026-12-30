# Verification record

Run from the release root with Python 3.10+ and Node.js 18+.

```powershell
python tools/build_site.py --check
python tests/structure.py
node --test tests/numerics.test.js
node tools/preflight.js
```

The optional browser pass uses Playwright and Chromium. With Playwright resolvable by Node and a local browser available, set CHROME_PATH to its executable or use the default Playwright Chromium installation. Run `node tests/browser.js`. No network requests are needed to use the workbench. The private reference audit is separate. See [reference inputs and hashes](docs/reference-audit.md).

## Checking the bilingual site

The browser suite checks both languages, language switching, input preservation, catalogue search, all chapter routes and localized illustrations. Run it again after changing either edition. The record below covers the original English release.

## Review on 28 December 2026

| Check | Result and scope |
|---|---|
| Node 24.24.0 | 22 tests passed. Independent hexagon and triangle cases, diameter inversion, tolerance stack, sizing and rounding, radial interference, timing and reset, gear torque and units, smooth cam derivatives, pattern state, heel sequence, invalid inputs and strict preflight rejection |
| Python 3.13.9 | Three optional reference tests passed on the named private inputs. Reproduce with `python tests/reference.py "$archive" data/assembly.raw.json`. An archive or raw export hash change is intentionally a failure pending review |
| Structural checks | 18 Markdown files, three JSON datasets, ten distinct SVGs plus generated copies, internal file links, Markdown table structure, HTML resource paths, Python compilation, JavaScript syntax and generation consistency checked |
| Chrome 159.0.8154.113 via Playwright | Direct local file at 1366 × 900 and 390 × 844 CSS pixels. Exercised nine tools, input changes, reset, animation, errors, search, all 18 reader chapters, figure decoding, route targets, horizontal page overflow and legacy calculator entry |
| Human-readable review | Compared chapter claims with the source notes, scanned manual pages, dimensions and decision dependencies. Visually reviewed the SVG set and selected desktop and phone-width renders |

### Corrections made during review

The first browser test found a collision between the reset button ID and the timing release input. Separate IDs and a duplicate-ID assertion now cover this. The historical Dulex baby pattern and the SK160 purchaser amendment were recovered on a second source pass. Distinct LK150 and SK860 lever behavior is called out. Near-zero computed web and tail gaps are normalized within 10⁻¹² mm to prevent misleading floating-point residuals at tangency.

### Boundaries of the tests

The browser check uses two viewport sizes in one desktop engine, not physical phones, screen readers or all browsers. It does not validate external link uptime, seller inventory, garment fit, actual cam dynamics, endurance or safety. The code is an educational workbench with chosen input ranges to prevent pathological values. Valid entry does not imply practical or safe dimensions. The cam simulator uses a fixed playback duration. Its reported speeds come from the specified path speed independently of playback. The selection simulator starts with one loop per site and assumes a successful operation. The heel view encodes one symmetric teaching example only.

No yarn, needle samples, printed components, real actuators or energized mechanisms were tested. No production files are approved. Evidence classifications and outstanding issues are in [the register](docs/decisions.md).
