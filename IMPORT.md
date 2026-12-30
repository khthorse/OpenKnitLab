# Integrate version 0.2

1. Extract into a clean staging directory. Open **OpenKnitLab/website/index.html** locally. The release requires no web server or network. Original manuals and STL files are deliberately absent.
2. Run the [verification commands](VALIDATION.md) there. Compare with the target checkout, normally C:\workspace\OpenKnitLab. In that checkout use `git status --short` and inspect existing local changes first. Keep the original archive, existing AGENTS.md, data/assembly.raw.json and tools/extract_blender_assembly.py untouched.
3. Merge **the contents of OpenKnitLab** into the repository root, not a nested second repository. Add paths that are absent. For a collision, compare with `git diff --no-index -- "existing path" "staged path"`. Exit 1 means differences. Merge intentionally. The 0.1 numbered chapters may be retained as an archive, with the new docs/README.md as entry. Preserve unrelated index pages and local styles.
4. If website/index.html already serves another feature, import the entire supplied website directory under website/lab instead. Keep the internal filenames together. Update handbook tool links and the site path in the two Python scripts if you take this option. Link to the lab from the existing home page. The supplied website/calculators/index.html forwards the old entry to the new tool. Never replace unrelated calculators without review.
5. Rebuild and test after merging. Inspect `git status --short`, `git diff --stat` and `git diff --check`. Review untracked files explicitly. No commit, push, deployment or change to the gaming PC checkout was made by this release.

## Where to edit the website

Open website/index.html and select English or Norsk bokmål in the header. The first visit uses English. The browser remembers the choice when local storage is available. Both editions use the same chapter addresses, inputs and calculations.

| Content | English source | Norwegian Bokmål source |
|---|---|---|
| Menus, chapter labels, calculator text, charts and messages | locales/en.json | locales/nb.json |
| Handbook | docs/*.md and ROADMAP.md, IMPORT.md, VALIDATION.md, CHANGELOG.md in the project root | docs/nb/*.md with matching filenames |
| Catalogue | data/needles.json including shared measurements and links | data/needles.nb.json by part ID |
| Illustrations | docs/graphics/*.svg | docs/nb/graphics/*.svg |

For example, to rename the cylinder tool, edit tools.ring.title in each language file. Keep JSON keys and placeholders like {field} unchanged. Edit field defaults in website/app.js and formulas in website/math.js only when changing behavior. Use website/index.html for the page structure and website/style.css for styling.

After editing, run `python tools/build_site.py` from the OpenKnitLab folder, reload the page and run the [verification commands](VALIDATION.md). The build replaces website/library.js and website/graphics copies. Make edits in the source files above.

## Maintenance

The Python standard library script renders the supported headings, paragraphs, tables, code, lists, relative links and figures into website/library.js and copies original SVGs. No build is needed to read the shipped site. Keep direct source links next to evidence via source IDs. Record lot and revision with every physical claim.

A static host can serve the generated website directory as its site root, including under a repository subpath. The embedded chapters and catalogue use local resources. Source links require internet. Links to private engineering data templates in the online reader are shown as repository references. For a later Pages deployment publish the reviewed website tree only, excluding reference/original, raw assembly exports, personal measurements and review scratch files. Do a rights and attribution check first. No deployment configuration is required for local use.
