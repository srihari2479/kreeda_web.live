// Usage: node scripts/build-assets.cjs <logo-light.png> <logo-dark.png>
// Trims and compresses the supplied logos into public/images/brand.
const sharp = require("sharp");
const path = require("path");
const [logoLight, logoDark] = process.argv.slice(2);
if (!logoDark) throw new Error("Usage: node scripts/build-assets.cjs <logoLight> <logoDark>");

(async () => {
  for (const [name, src] of [["logo-light", logoLight], ["logo-dark", logoDark]]) {
    const trimmed = await sharp(src).trim({ threshold: 12 }).png().toBuffer();
    await sharp(trimmed)
      .resize({ width: 640 })
      .webp({ quality: 92, alphaQuality: 100 })
      .toFile(path.join(__dirname, "..", "public", "images", "brand", `${name}.webp`));
  }
})();
