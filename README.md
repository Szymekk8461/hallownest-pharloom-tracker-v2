# Hallownest Tracker

A simple, dark-themed progress tracker for **Hollow Knight 112% completion** (base game + all free DLCs).

Built for you and your friends. Progress is saved in the browser (localStorage) so it persists between visits. Multiple profiles are supported so several people can track on the same device.

## Features (current)

- Dark Gothic UI inspired by Hollow Knight (Cinzel & Inter typography with lifeblood/soul cyan accents)
- Accurate 112% Completion Bar — calculates exact completion percentage in real time across all 5 categories
- Category Overview Dashboard — clickable progress cards with individual completion bars for every category
- Advanced Filtering & Sorting — filter any checklist by Status (All, Remaining, Completed, 112% only), Type (Mask Shard, Grub, Spell Upgrade, Pantheon, etc.), and Area, plus a Sort by area grouping toggle
- Direct Wiki Links — every item includes a Wiki ↗ button opening its page on hollowknight.wiki
- Multi-Profile Support — switch between profiles, add new profiles, export/import progress as .json backups, or reset individual profiles

## Tracked Categories & 112% Breakdown
- All 112% of Hollow Knight completion is tracked and calculated automatically (`17% + 40% + 9% + 25% + 21% = 112%`), with every item displaying its exact percentage mark (`+1%`, `+2%`, `+0.25%`, `+0.33%`, or `0%`):

1. **Bosses (`data/bosses.json`) — 17%**
   - **112% Bosses (17%):** Gruz Mother, False Knight, Brooding Mawlek, Hornet Protector, Mantis Lords, Soul Master, Watcher Knight, The Collector, Dung Defender, Broken Vessel, Uumuu, Nosk, Hornet Sentinel, Hive Knight, Traitor Lord, Troupe Master Grimm, and Nightmare King Grimm / Banishment (`+1%` each).
   - **Optional / Non-112% Bosses (`0%`):** Mini-bosses, The Hollow Knight, The Radiance, and Godhome boss fights (tracked for completion without affecting the 112% counter). Dream Boss rematches and Warrior Dreams live in **Dreams & Trials** rather than duplicated here.

2. **Charms (`data/charms.json`) — 40%**
   - Tracks all **40** charms across Hallownest (`+1%` each), including Fragile/Unbreakable and Kingsoul/Void Heart variants.

3. **Collectibles (`data/collectibles.json`) — 9%**
   - **Mask Shards (16 total — 4%):** Every 4 shards collected awards `+1%` (`+0.25%` per shard).
   - **Vessel Fragments (9 total — 3%):** Every 3 fragments collected awards `+1%` (`+0.33%` per fragment).
   - **King's Brand (`+2%`):** Awards `+2%` toward 112%.
   - **Bonus & Utility Items (`0%`):** Includes the remaining Key Items moved from Abilities & Spells (Lumafly Lantern, Tram Pass, Shopkeeper's Key, Elegant Key, Love Key), all **46** individual Grubs by area, **6** Pale Ore, and **8** Charm Notches with type and area filters.

4. **Abilities & Spells (`data/abilities.json`) — 25%**
   - **Movement Abilities (12%):** Mothwing Cloak, Mantis Claw, Crystal Heart, Monarch Wings, Isma's Tear, and Shade Cloak (`+2%` each).
   - **Spells & Spell Upgrades (6%):** Vengeful Spirit, Desolate Dive, Howling Wraiths, Shade Soul, Descending Dark, and Abyss Shriek (`+1%` each).
   - **Nail Arts (3%):** Great Slash, Dash Slash, and Cyclone Slash (`+1%` each).
   - **Nail Upgrades (4%):** Sharpened, Channelled, Coiled, and Pure Nail (`+1%` each).

5. **Dreams & Trials (`data/dreams-trials.json`) — 21%**
   - **Dreamers (3%):** Lurien, Monomon, and Herrah (`+1%` each).
   - **Warrior Dreams (7%):** Xero, Gorb, Elder Hu, Marmu, No Eyes, Galien, and Markoth (`+1%` each).
   - **Dream Nail & Seer (3%):** Dream Nail, Awoken Dream Nail, and Seer Ascension at 2400 Essence (`+1%` each).
   - **Dream Boss Rematches (`0%`):** Failed Champion, Soul Tyrant, White Defender, Lost Kin, and Grey Prince Zote (consolidated here with `0%` direct 112% points).
   - **Colosseum of Fools (3%):** Trial of the Warrior, Trial of the Conqueror, and Trial of the Fool (`+1%` each).
   - **Godhome & Pantheons (5%):** Godtuner (`+1%`) and Pantheons of the Master, Artist, Sage, and Knight (`+1%` each), plus Pantheon of Hallownest (`0%`, optional).

6. **Map (`#view-map`)**
   - Embedded interactive Hallownest map with toggleable source switcher (ScriptersWar / Hollow Knight Wiki) and fullscreen launcher.

## Project Structure

- hallownest-tracker/
- ├── index.html               # App layout, sidebar navigation, and category views
- ├── css/
- │   └── style.css            # Dark theme styling, checklist cards, filters, and map layout
- ├── js/
- │   └── app.js               # State management, localStorage profiles, filtering, and 112% math
- ├── data/
- │   ├── bosses.json          # Boss encounters
- │   ├── charms.json          # All 40 charms
- │   ├── collectibles.json    # Mask Shards, Vessel Fragments, all 46 Grubs, Pale Ore, Charm Notches
- │   ├── abilities.json       # Movement, Spells, Spell Upgrades, Nail Arts/Upgrades, Dream Nail, Keys
- │   ├── side-collectibles.json    # Rancid eggs, Wanderer's Journals, Hallownest Seals, King's Idols, Arcane Eggs
- │   ├── hunters-journal.json # Hunter's Journal Entries
- │   └── dreams-trials.json   # Dreamers, Warrior Dreams, DLC bosses, Colosseum Trials, Pantheons
- ├── assets
- │   ├── abilities            # Contains icons for abilities
- │   ├── bosses               # Contains icons for bosses
- │   ├── charms               # Contains icons for charms
- │   ├── collectibles         # Contains icons for collectibles
- │   ├── side-collectibles    # Contains icons for side collectibles
- │   ├── hunters-journal      # Contains icons for hunter's journal
- │   ├── category-icons       # Contains icons for category icons
- │   ├── dreams-trials        # Contains icons for dreams & trials
- │   ├── favicon.ico
- │   └── logo.png
- └── README.md

## Changelog

- v1.6 Phone layout fixes
   - Fixed squares layout on phones so they would look like actual squares.
   - Fixed compact list on phones to be more compact.
   - Added logo on the site.

- v1.5 Hunter's Journal category
   - Added hunter's journal category with all 168 entries with icons.
   - Added new icons for the categories.
   - Added favicon.

- v1.4 Side Collectibles category
   - Added side collectibles category containing rancid eggs and sellable items.

- v1.3 Phone compatibility
   - Added phone compatibility with extendable menu on the left to choose the categories.
   - Updated overview screen.
   - Fixed the scrolling navigation bar.

- v1.2 Icons and category segregation
   - Added icons for everything across all categories.
   - Added exact percentage for every item the boss or items give after collecting or defeating.
   - Organized the categories so there are no duplicates.
   - Moved the dream bosses to 'dreams & trials' category.

- v1.1 Styles
   - Changed the styles of the menu animations and transitions.
   - Added buttons to change from list to squares and compact

- v1.0 Interactive Map & Full Documentation
   - Added the embedded Interactive Map of Hallownest in the Map view with source switcher (ScriptersWar & Hollow Knight Wiki) and fullscreen link.
   - Updated README.md with full feature documentation, 112% calculation breakdown, and changelog.

- v0.7 — Dreams & Trials Category (Full 112% Completion)
   - Added data/dreams-trials.json covering Dreamers, Warrior Dreams, DLC bosses, Colosseum of Fools trials, and Godhome Pantheons.
   - Completed the exact 112% overall progress calculation (14% + 40% + 7% + 30% + 21% = 112%).

- v0.6 — Abilities & Spells Category
   - Added data/abilities.json with sub-categories (Type filter) for Movement Abilities, Spells, Spell Upgrades, Nail Arts, Nail Upgrades, Dream Nail milestones, and Key Items.
   - Added 2% weighting logic for core movement upgrades and King's Brand.

- v0.5 — Collectibles Category & Individual Grubs
   - Added data/collectibles.json featuring all 16 Mask Shards, 9 Vessel Fragments, 6 Pale Ore, 8 Charm Notches, and all 46 Grubs as individual entries.
   - Added Type dropdown filter and fractional 112% calculation (Math.floor(shards / 4) + Math.floor(vessels / 3)).

- v0.4 — Bosses & Charms Checklists
   - Built generic checklist renderer with status filters (All, Remaining, Completed, 112% only), area dropdown, area sorting, and Wiki ↗ links.

- v0.1–v0.3 — Initial Setup
   - Created dark gothic UI shell, sidebar navigation, overview cards, multi-profile localStorage persistence, and JSON import/export.