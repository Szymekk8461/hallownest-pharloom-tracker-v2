# Hallownest Tracker

A simple, dark-themed progress tracker for **Hollow Knight 112% completion** (base game + all free DLCs).

Built for you and your friends. Progress is saved in the browser (localStorage) so it persists between visits. Multiple profiles are supported so several people can track on the same device.

## Features (current)

- Dark gothic UI inspired by Hollow Knight
- Overall completion percentage bar
- Category overview cards
- Profile switcher + add new profiles
- Export / Import progress as JSON
- Reset per profile
- Fully static — works on GitHub Pages

## Coming next

- Full item lists (bosses, charms, mask shards, vessel fragments, abilities, spells, nail arts, Colosseum, Grimm Troupe, Godmaster, etc.)
- Checkboxes with images and location notes
- Interactive map (later)
- Accurate 112% percentage calculation

## How to use on GitHub Pages

1. Go to the repository **Settings → Pages**.
2. Under **Source**, choose **Deploy from a branch**.
3. Select branch **main** and folder **/ (root)**.
4. Click Save. After a minute the site will be live at:

   **https://szymonbelciak40-arch.github.io/hallownest-tracker/**

## Local development

Just open `index.html` in a browser, or use any static server:

```bash
npx serve .
```

## Data

Item data will live in `data/` as JSON so it is easy to update.

---

Progress is stored only in your browser. Clearing site data will erase it (use Export to back up).
