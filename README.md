# urbn3d

Real Indian cities in 3D, in the browser: every house, street and tree from open map data, traffic, day and night, and a metro that runs.

![Bangalore](docs/city.webp)

- **Four cities so far:** Bangalore, Mumbai, Hyderabad and Delhi, each with its own colours, landmarks, buses and autos.
- **Look around:** from above, flying, walking, driving an auto, behind a bus, or on a tour of the landmarks.
- **The metro:** trains, stations, tunnels, and trips from door to door with the right exit. It can be switched off.
- **Light:** a city opens with about 3 to 4 MB and streams the rest. It lowers its detail by itself on slow devices, and works on phones.
- **Any other city:** one command builds it from open data.

## Quick start

You need [Node.js](https://nodejs.org) 22 or newer.

```bash
git clone --depth 1 https://github.com/prabhat-gp/urbn3d.git
cd urbn3d
npm install
npm run dev
```

Open http://127.0.0.1:5190, or another city: `?city=mumbai`, `?city=hyderabad`, `?city=delhi`.

## Your city

You also need Python 3.11 or newer. This looks the city up, downloads the open data, and builds it:

```bash
npm run city -- Pune
```

Then open `?city=pune`. Pune took 5 minutes on an old laptop with a fast line, and 0.4 GB in `work/`, which you can delete afterwards. More choices:

| Choice                 | What it does                                                             |
| ---------------------- | ------------------------------------------------------------------------ |
| `--km 8`               | How far the city goes to each side. Without it, as far as the metro does |
| `--at 18.5204,73.8567` | The middle, if the name is not found                                     |
| `--like mumbai`        | Whose colours it starts with                                             |

What comes out has real houses, streets, trees, water, towers, metro lines, stations and exits. Landmarks, colours, buses and signs are what makes
it that city: [cities/README.md](cities/README.md) says how to add them.

For now a city needs a metro that runs and is in OpenStreetMap, and lies in India: the clock, the traffic on the left and the autos are Indian.

## Commands

| Command           | What it does                                                                                                     |
| ----------------- | ---------------------------------------------------------------------------------------------------------------- |
| `npm run dev`     | Starts the site and updates it while you edit                                                                    |
| `npm run city`    | Builds the data of a city                                                                                        |
| `npm run build`   | Builds the site into `dist/`: plain files for any web server. `VITE_CITY=mumbai` chooses the first city          |
| `npm run preview` | Shows the built site                                                                                             |
| `npm test`        | Tests trips, exits, search and texts. `CITY=mumbai` in front for another city. Delhi is large: `ROUNDS=0.02` too |
| `npm run check`   | Formatting, lint, tests and build: run it before you commit                                                      |

## Structure

```
src/
  start.js       the opening film at once, then the rest
  main.js        starts the planner and a flat map first, then the 3D city
  app.js         clicks, keys and links
  world.js       puts the 3D view together: engine, metro and one city
  core/          which city, and its data
  engine/        what every city shares: picture, light, camera, houses, streets, traffic, vehicles
  metro/         the metro as a layer on top: trains, stations, tunnels, trip planning
  plain/         what a new city starts with
  ui/            the panel, one file for each part of it
  i18n/          the texts in Hindi and Kannada; English is the key
  styles/
cities/NAME/     what only this city has: colours, landmarks, vehicles, the tour
public/data/NAME/  the data the scripts make
tools/           the scripts
tests/
```

## Good to know

- Bangalore follows the published timetable. For the other cities there is none in open data, so their times and fares are made from press reports and are approximate. The app says so.
- Visits are not counted, unless you build with `VITE_CLARITY` set to a Microsoft Clarity project. The location of a person stays on the device.
- Heights of most houses are estimated from space, so a single house can be wrong.

## Contributing

Branch from `qa` and open the pull request to `qa`; `main` only gets what was checked there. Run `npm run check` first. The data of a city is about 20 MB and git keeps every version of it, so commit `public/data/` only when the data itself changed.

## Licence

Code: [MIT](LICENSE). Data: ODbL and CC BY 4.0, see [DATA-LICENCES.md](DATA-LICENCES.md). Not connected with any metro or bus company.
