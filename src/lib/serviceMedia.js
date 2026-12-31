import cameraPipe from "../assets/services/camera-pipe.mp4";
import cameraPipePoster from "../assets/services/camera-pipe-poster.webp";
import cameraRoots from "../assets/services/camera-roots.webp";
import drainAfter from "../assets/services/drain-after.webp";
import drainAfter600 from "../assets/services/drain-after-600.webp";
import drainAngel from "../assets/services/drain-angel.mp4";
import drainAngelPoster from "../assets/services/drain-angel-poster.webp";
import drainBefore from "../assets/services/drain-before.webp";
import drainBefore600 from "../assets/services/drain-before-600.webp";
import drainRoots from "../assets/services/drain-roots.webp";
import drainRoots600 from "../assets/services/drain-roots-600.webp";
import fixtureFaucet from "../assets/services/fixture-faucet.webp";
import fixtureFaucet600 from "../assets/services/fixture-faucet-600.webp";
import fixtureKohler from "../assets/services/fixture-kohler.webp";
import fixtureKohler600 from "../assets/services/fixture-kohler-600.webp";
import fixtureSmartToilet from "../assets/services/fixture-smart-toilet.mp4";
import fixtureSmartToiletPoster from "../assets/services/fixture-smart-toilet-poster.webp";
import fixtureToilet from "../assets/services/fixture-toilet.webp";
import fixtureToilet600 from "../assets/services/fixture-toilet-600.webp";
import gasLeakTest from "../assets/services/gas-leak-test.mp4";
import gasLeakTestPoster from "../assets/services/gas-leak-test-poster.webp";
import gasLine from "../assets/services/gas-line.mp4";
import gasLinePoster from "../assets/services/gas-line-poster.webp";
import gasMeters from "../assets/services/gas-meters.webp";
import gasMeters600 from "../assets/services/gas-meters-600.webp";
import gasShutoff from "../assets/services/gas-shutoff.mp4";
import gasShutoffPoster from "../assets/services/gas-shutoff-poster.webp";
import gasTape from "../assets/services/gas-tape.mp4";
import gasTapePoster from "../assets/services/gas-tape-poster.webp";
import heaterNoritz from "../assets/services/heater-noritz.webp";
import heaterNoritz600 from "../assets/services/heater-noritz-600.webp";
import heaterTank from "../assets/services/heater-tank.webp";
import heaterTank600 from "../assets/services/heater-tank-600.webp";
import heaterTankless from "../assets/services/heater-tankless.webp";
import heaterTankless600 from "../assets/services/heater-tankless-600.webp";
import waterCopper from "../assets/services/water-copper.webp";
import waterCopper600 from "../assets/services/water-copper-600.webp";
import waterMonitor from "../assets/services/water-monitor.mp4";
import waterMonitorPoster from "../assets/services/water-monitor-poster.webp";

// Photos and clips from Angel's jobs, by service title. The first one shows first.
// photo: src (+ small, a 600px copy for phones) | clip: video + poster | label: badge on a before/after pair
// caption: shown under the picture | alt: read aloud to blind visitors
// Pictures and clips are 3:4 upright. wide: on the first item when the service's are 4:3 landscape
// A service with nothing here simply shows no photos.
export const serviceMedia = {
  "Drain Cleaning": [
    { video: drainAngel, poster: drainAngelPoster, alt: "Angel pulling a mass of tree roots out of a drain", caption: "Angel pulling tree roots out of a drain" },
    { src: drainRoots, small: drainRoots600, alt: "Two long clumps of roots held up beside an open drain pipe", caption: "Roots cleared from a drain line" },
  ],
  "Camera Inspections": [
    { src: cameraRoots, wide: true, alt: "Sewer camera view of tree roots blocking a pipe", caption: "Roots blocking a pipe, 17 feet in" },
    { video: cameraPipe, poster: cameraPipePoster, alt: "Sewer camera view inside a pipe with heavy buildup", caption: "Heavy buildup inside a pipe, 71 feet in" },
  ],
  "Water Heaters": [
    { src: heaterTankless, small: heaterTankless600, alt: "Navien tankless water heater beside the AP Plumbing & Rooter truck", caption: "Navien tankless water heater on an outside wall" },
    { src: heaterTank, small: heaterTank600, alt: "Bradford White tank water heater in a closet", caption: "Bradford White tank, strapped, with an expansion tank" },
    { src: heaterNoritz, small: heaterNoritz600, alt: "Noritz tankless water heater on a rooftop", caption: "Noritz tankless water heater on a rooftop" },
  ],
  Fixtures: [
    { src: fixtureFaucet, small: fixtureFaucet600, alt: "Black and brass kitchen faucet over a white sink", caption: "Black and brass kitchen faucet" },
    { src: fixtureKohler, small: fixtureKohler600, alt: "Matte black Kohler faucet over a steel sink", caption: "Matte black Kohler kitchen faucet" },
    { src: fixtureToilet, small: fixtureToilet600, alt: "One-piece toilet in a green tiled bathroom", caption: "One-piece toilet" },
    { video: fixtureSmartToilet, poster: fixtureSmartToiletPoster, alt: "TOTO smart toilet opening and closing by remote", caption: "TOTO smart toilet with a remote" },
  ],
  "Water Repairs": [
    { src: waterCopper, small: waterCopper600, alt: "Copper piping with a leak monitor on an outside wall", caption: "New copper piping with a leak monitor" },
    { video: waterMonitor, poster: waterMonitorPoster, alt: "Moen leak monitor connected to copper piping", caption: "Moen leak monitor on copper piping" },
  ],
  "Drain Repairs": [
    { src: drainBefore, small: drainBefore600, label: "Before", alt: "Rusted cast iron drain pipe with a hole in it", caption: "Old drain pipe, rusted through" },
    { src: drainAfter, small: drainAfter600, label: "After", alt: "New black drain pipe in an open wall and floor", caption: "New drain line in, with the wall still open" },
  ],
  "Gas Repairs": [
    { src: gasMeters, small: gasMeters600, alt: "Row of gas meters with red earthquake shut-off valves on an outside wall", caption: "Gas meters with earthquake shut-off valves" },
    { video: gasLine, poster: gasLinePoster, alt: "New yellow gas line running through a trench in a lawn", caption: "New underground gas line" },
    { video: gasTape, poster: gasTapePoster, alt: "Caution tape reading buried gas line below, laid in a trench", caption: "Warning tape laid over the buried gas line" },
    { video: gasLeakTest, poster: gasLeakTestPoster, alt: "Pressure gauge on a gas pipe, then bubbles forming at a leak", caption: "Pressure test, with bubbles showing the leak" },
    { video: gasShutoff, poster: gasShutoffPoster, alt: "Close view of a red Little Firefighter earthquake gas shut-off valve", caption: "Earthquake shut-off valve on a gas meter" },
  ],
};

// The strip on the main page: the strongest shots, seen without opening a service
const [drainOld, drainNew] = serviceMedia["Drain Repairs"];
export const recentWork = [
  { src: drainAngelPoster, alt: "Angel holding up a mass of tree roots pulled from a drain", caption: "Tree roots pulled out of a drain" },
  serviceMedia["Water Heaters"][0],
  drainOld,
  drainNew,
  serviceMedia["Water Repairs"][0],
];
