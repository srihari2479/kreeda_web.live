/** Turns the originals in assets/ai-originals into the web images in public/images. */
const sharp = require("sharp");
const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const source = (name) => {
  const file = ["png", "webp", "jpg"].map((ext) => path.join(root, "assets/ai-originals", `${name}.${ext}`)).find(fs.existsSync);
  if (!file) throw new Error(`Missing original: ${name}`);
  return file;
};

/** Photos: [name, top of the 3:4 portrait crop, top of the 3:2 landscape crop]. */
const players = [
  ["fast-bowler", 40, 260], ["woman-batter", 100, 260], ["wicketkeeper", 130, 340],
  ["diving-catch", 80, 340], ["turf-cricket", 130, 290], ["trophy-team", 100, 540],
];

async function write(name, region, width, file) {
  await sharp(source(name)).extract(region).resize({ width }).webp({ quality: 80 }).toFile(path.join(root, "public/images", file));
}

(async () => {
  for (const [name, portraitTop, wideTop] of players) {
    await write(name, { left: 0, top: portraitTop, width: 1024, height: 1365 }, 720, `players/${name}.webp`);
    await write(name, { left: 0, top: wideTop, width: 1024, height: 683 }, 760, `wide/${name}.webp`);
  }
})();
