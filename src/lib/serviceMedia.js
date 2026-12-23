import cameraBlockage from "../assets/services/camera-blockage.mp4";
import cameraBlockagePoster from "../assets/services/camera-blockage-poster.webp";
import cameraPipe from "../assets/services/camera-pipe.mp4";
import cameraPipePoster from "../assets/services/camera-pipe-poster.webp";
import cameraRoots from "../assets/services/camera-roots.webp";
import drainAfter from "../assets/services/drain-after.webp";
import drainAfter600 from "../assets/services/drain-after-600.webp";
import drainAngel from "../assets/services/drain-angel.mp4";
import drainAngelPoster from "../assets/services/drain-angel-poster.webp";
import drainBefore from "../assets/services/drain-before.webp";
import drainBefore600 from "../assets/services/drain-before-600.webp";
import drainLongRoots from "../assets/services/drain-long-roots.mp4";
import drainLongRootsPoster from "../assets/services/drain-long-roots-poster.webp";
import drainRoots from "../assets/services/drain-roots.webp";
import drainRoots600 from "../assets/services/drain-roots-600.webp";
import fixtureDisposal from "../assets/services/fixture-disposal.webp";
import fixtureDisposal600 from "../assets/services/fixture-disposal-600.webp";
import fixtureFaucet from "../assets/services/fixture-faucet.webp";
import fixtureFaucet600 from "../assets/services/fixture-faucet-600.webp";
import fixtureFaucetWide from "../assets/services/fixture-faucet-wide.webp";
import fixtureFaucetWide600 from "../assets/services/fixture-faucet-wide-600.webp";
import fixtureKohler from "../assets/services/fixture-kohler.webp";
import fixtureKohler600 from "../assets/services/fixture-kohler-600.webp";
import fixtureShower from "../assets/services/fixture-shower.webp";
import fixtureShower600 from "../assets/services/fixture-shower-600.webp";
import fixtureSink from "../assets/services/fixture-sink.webp";
import fixtureSink600 from "../assets/services/fixture-sink-600.webp";
import fixtureSmartToilet from "../assets/services/fixture-smart-toilet.mp4";
import fixtureSmartToiletPoster from "../assets/services/fixture-smart-toilet-poster.webp";
import fixtureToilet from "../assets/services/fixture-toilet.webp";
import fixtureToilet600 from "../assets/services/fixture-toilet-600.webp";
import fixtureToiletBlue from "../assets/services/fixture-toilet-blue.webp";
import fixtureToiletBlue600 from "../assets/services/fixture-toilet-blue-600.webp";
import fixtureToiletGray from "../assets/services/fixture-toilet-gray.webp";
import fixtureToiletGray600 from "../assets/services/fixture-toilet-gray-600.webp";
import fixtureToiletWallpaper from "../assets/services/fixture-toilet-wallpaper.webp";
import fixtureToiletWallpaper600 from "../assets/services/fixture-toilet-wallpaper-600.webp";
import heaterNoritz from "../assets/services/heater-noritz.webp";
import heaterNoritz600 from "../assets/services/heater-noritz-600.webp";
import heaterTank from "../assets/services/heater-tank.webp";
import heaterTank600 from "../assets/services/heater-tank-600.webp";
import heaterTankCorner from "../assets/services/heater-tank-corner.webp";
import heaterTankCorner600 from "../assets/services/heater-tank-corner-600.webp";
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
    { video: drainLongRoots, poster: drainLongRootsPoster, alt: "A long mass of roots being pulled out of a drain pipe" },
  ],
  "Camera Inspections": [
    { src: cameraRoots, wide: true, alt: "Sewer camera view of tree roots blocking a pipe" },
    { video: cameraPipe, poster: cameraPipePoster, alt: "Sewer camera moving through a pipe with heavy buildup" },
    { video: cameraBlockage, poster: cameraBlockagePoster, alt: "Sewer camera watching a cable break through a blockage" },
  ],
  "Water Heaters": [
    { src: heaterTankless, small: heaterTankless600, alt: "Navien tankless water heater beside the AP Plumbing & Rooter truck" },
    { src: heaterTank, small: heaterTank600, alt: "Bradford White tank water heater in a closet" },
    { src: heaterNoritz, small: heaterNoritz600, alt: "Noritz tankless water heater on a rooftop" },
    { src: heaterTankCorner, small: heaterTankCorner600, alt: "Bradford White tank water heater with an expansion tank" },
  ],
  Fixtures: [
    { src: fixtureFaucet, small: fixtureFaucet600, alt: "Black and brass kitchen faucet over a white sink" },
    { src: fixtureToilet, small: fixtureToilet600, alt: "One-piece toilet in a green tiled bathroom" },
    { src: fixtureKohler, small: fixtureKohler600, alt: "Matte black Kohler kitchen faucet" },
    { video: fixtureSmartToilet, poster: fixtureSmartToiletPoster, alt: "TOTO smart toilet opening and closing" },
    { src: fixtureSink, small: fixtureSink600, alt: "Chrome faucet on a bathroom sink" },
    { src: fixtureShower, small: fixtureShower600, alt: "Moen tub and shower handle and spout" },
    { src: fixtureDisposal, small: fixtureDisposal600, alt: "InSinkErator garbage disposal under a sink" },
    { src: fixtureToiletBlue, small: fixtureToiletBlue600, alt: "One-piece toilet on blue tile" },
    { src: fixtureToiletWallpaper, small: fixtureToiletWallpaper600, alt: "One-piece toilet in a wallpapered bathroom" },
    { src: fixtureToiletGray, small: fixtureToiletGray600, alt: "Two-piece toilet on gray tile" },
    { src: fixtureFaucetWide, small: fixtureFaucetWide600, alt: "Black and brass kitchen faucet and sink, wider view" },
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
