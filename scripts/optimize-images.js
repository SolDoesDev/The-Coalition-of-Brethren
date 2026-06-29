import sharp from 'sharp'
import path from 'path'
import fs from 'fs'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const imagesDir = path.join(__dirname, '../src/assets/images')

const IMAGES = [
  { input: 'IMG_0520.JPEG', output: 'IMG_0520.webp', width: 1400, quality: 80 }, // hero
  { input: 'IMG_0143.JPEG', output: 'IMG_0143.webp', width: 800,  quality: 80 }, // about portrait
  { input: 'IMG_0136.JPEG', output: 'IMG_0136.webp', width: 600,  quality: 75 }, // gallery
  { input: 'IMG_0139.JPEG', output: 'IMG_0139.webp', width: 600,  quality: 75 }, // gallery
  { input: 'IMG_0148.JPEG', output: 'IMG_0148.webp', width: 600,  quality: 75 }, // gallery
  { input: 'IMG_0516.JPEG', output: 'IMG_0516.webp', width: 600,  quality: 75 }, // gallery
  { input: 'IMG_0521.JPEG', output: 'IMG_0521.webp', width: 600,  quality: 75 }, // gallery
]

let total = { before: 0, after: 0 }

for (const { input, output, width, quality } of IMAGES) {
  const inputPath  = path.join(imagesDir, input)
  const outputPath = path.join(imagesDir, output)

  await sharp(inputPath)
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
