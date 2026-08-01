import sharp from 'sharp'
import path from 'path'
import fs from 'fs'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const imagesDir = path.join(__dirname, '../src/assets/images')

const IMAGES = [
  { input: 'about/IMG_0520.JPEG', output: 'about/IMG_0520.webp', width: 1400, quality: 80 }, // our story
  { input: 'about/IMG_0143.JPEG', output: 'about/IMG_0143.webp', width: 800,  quality: 80 }, // our story (unused legacy portrait)
  { input: 'gallery/IMG_0136.JPEG', output: 'gallery/IMG_0136.webp', width: 600, quality: 75 }, // gallery
  { input: 'gallery/IMG_0139.JPEG', output: 'gallery/IMG_0139.webp', width: 600, quality: 75 }, // gallery
  { input: 'gallery/IMG_0148.JPEG', output: 'gallery/IMG_0148.webp', width: 600, quality: 75 }, // gallery
  { input: 'gallery/IMG_0516.JPEG', output: 'gallery/IMG_0516.webp', width: 600, quality: 75 }, // gallery
  { input: 'gallery/IMG_0521.JPEG', output: 'gallery/IMG_0521.webp', width: 600, quality: 75 }, // gallery
  { input: 'founder/YESH Dat ME.JPEG', output: 'founder/founder.webp', width: 800, quality: 80, cropTop: 400 }, // founder portrait, trims blank wall above his head
]

let total = { before: 0, after: 0 }

for (const { input, output, width, quality, cropTop } of IMAGES) {
  const inputPath  = path.join(imagesDir, input)
  const outputPath = path.join(imagesDir, output)

  let pipeline = sharp(inputPath).rotate()

  if (cropTop) {
    const meta = await sharp(inputPath).metadata()
    // EXIF orientations 5-8 are 90°-rotated, so .rotate() swaps width/height at output time.
    const swapped = meta.orientation >= 5 && meta.orientation <= 8
    const fullWidth  = swapped ? meta.height : meta.width
    const fullHeight = swapped ? meta.width  : meta.height
    pipeline = pipeline.extract({ left: 0, top: cropTop, width: fullWidth, height: fullHeight - cropTop })
  }

  await pipeline
    .resize({ width, withoutEnlargement: true })
    .webp({ quality })
    .toFile(outputPath)

  const before = fs.statSync(inputPath).size
  const after  = fs.statSync(outputPath).size
  const saving = Math.round((1 - after / before) * 100)
  total.before += before
  total.after  += after
  console.log(`✓  ${output.padEnd(20)} ${(before/1024).toFixed(0).padStart(5)}KB → ${(after/1024).toFixed(0).padStart(4)}KB  (${saving}% smaller)`)
}

const totalSaving = Math.round((1 - total.after / total.before) * 100)
console.log(`\nTotal: ${(total.before/1024/1024).toFixed(1)}MB → ${(total.after/1024/1024).toFixed(1)}MB  (${totalSaving}% saved)`)
