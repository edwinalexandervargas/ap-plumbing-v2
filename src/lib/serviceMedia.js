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
import fixtureToilet from "../assets/services/fixture-toilet.webp";
import fixtureToilet600 from "../assets/services/fixture-toilet-600.webp";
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
// wide: on the first item when the service's pictures are landscape
// A service with nothing here simply shows no photos.
export const serviceMedia = {
  "Drain Cleaning": [
    { video: drainAngel, poster: drainAngelPoster, alt: "Angel pulling a mass of tree roots out of a drain" },
    { src: drainRoots, small: drainRoots600, alt: "Tree roots cleared from a clogged drain line" },
  ],
  "Camera Inspections": [
    { src: cameraRoots, wide: true, alt: "Sewer camera view of tree roots blocking a pipe" },
    { video: cameraPipe, poster: cameraPipePoster, alt: "Sewer camera moving through a pipe with heavy buildup" },
  ],
  "Water Heaters": [
    { src: heaterTankless, small: heaterTankless600, alt: "Navien tankless water heater beside the AP Plumbing & Rooter truck" },
    { src: heaterTank, small: heaterTank600, alt: "Bradford White tank water heater in a closet" },
    { src: heaterNoritz, small: heaterNoritz600, alt: "Noritz tankless water heater on a rooftop" },
  ],
  Fixtures: [
    { src: fixtureFaucet, small: fixtureFaucet600, alt: "Black and brass kitchen faucet over a white sink" },
    { src: fixtureToilet, small: fixtureToilet600, alt: "One-piece toilet in a green tiled bathroom" },
    { src: fixtureKohler, small: fixtureKohler600, alt: "Matte black Kohler kitchen faucet" },
  ],
  "Water Repairs": [
    { src: waterCopper, small: waterCopper600, alt: "New copper piping with a leak monitor on an outside wall" },
    { video: waterMonitor, poster: waterMonitorPoster, alt: "Moen leak monitor on new copper piping" },
  ],
  "Drain Repairs": [
    { src: drainBefore, small: drainBefore600, label: "Before", alt: "Rusted cast iron drain pipe with a hole in it" },
    { src: drainAfter, small: drainAfter600, label: "After", alt: "New drain pipe installed in its place" },
  ],
};
