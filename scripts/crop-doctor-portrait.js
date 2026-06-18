const sharp = require("sharp");
const path = require("path");

const source = path.join(
  __dirname,
  "../.cursor-source/casey-gremore-source.png"
);
const dest = path.join(__dirname, "../public/images/casey-gremore-portrait.png");

async function crop() {
  const meta = await sharp(source).metadata();
  const width = meta.width || 400;
  const height = meta.height || 500;
  const cropHeight = Math.floor(height * 0.78);

  await sharp(source)
    .extract({ left: 0, top: 0, width, height: cropHeight })
    .png({ quality: 90 })
    .toFile(dest);

  console.log(`Cropped portrait saved: ${dest} (${width}x${cropHeight})`);
}

crop().catch(console.error);
