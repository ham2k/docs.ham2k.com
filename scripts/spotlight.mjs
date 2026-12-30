// Crops a screenshot and draws attention to part of it: everything outside the
// given areas is dimmed, and each area gets a ring.
//
//   node scripts/spotlight.mjs in.png out.png [--crop x,y,w,h] [--spot x,y,w,h]... [--number] [--radius 8] [--scale 2]
//
// Coordinates are in the app's own pixels, measured from the top left of the
// original screenshot. `--scale` is how many image pixels each of those takes
// (2 for a Retina screenshot, the default). `--radius` rounds the corners of the
// areas; raise it to follow a pill-shaped button.
//
// `--number` numbers the areas in the order given, to match a numbered list in
// the text. The number goes in the middle of its area, unless `--spot` says where
// in two more values, `x,y,w,h,numberX,numberY` (the second is optional).
import { parseArgs } from 'node:util';
import sharp from 'sharp';

const DIM = 0.45;
const RING = '#ff8a00';

const { values, positionals } = parseArgs({
	allowPositionals: true,
	options: {
		crop: { type: 'string' },
		spot: { type: 'string', multiple: true, default: [] },
		number: { type: 'boolean', default: false },
		radius: { type: 'string', default: '8' },
		scale: { type: 'string', default: '2' },
	},
});

const [input, output] = positionals;
if (!input || !output) {
	console.error('Usage: node scripts/spotlight.mjs in.png out.png [--crop x,y,w,h] [--spot x,y,w,h]... [--number] [--radius 8] [--scale 2]');
	process.exit(1);
}
if (input === output) {
	console.error('Write to a different file, so the original screenshot stays clean.');
	process.exit(1);
}

const scale = Number(values.scale);
const radius = Number(values.radius) * scale;
const area = (text) => {
	const numbers = text.split(',').map(Number);
	if (numbers.length < 4 || numbers.length > 6 || numbers.some(Number.isNaN)) {
		console.error(`Expected x,y,w,h but got "${text}"`);
		process.exit(1);
	}
	const [x, y, w, h, badgeX = x + w / 2, badgeY = y + h / 2] = numbers.map((n) => Math.round(n * scale));
	return { x, y, w, h, badgeX, badgeY };
};

const { width, height } = await sharp(input).metadata();
const crop = values.crop ? area(values.crop) : { x: 0, y: 0, w: width, h: height };
const spots = values.spot.map(area);

// A wide screenshot is shown smaller on the page, so its marks are drawn larger.
const ringWidth = Math.max(3 * scale, crop.w / 250);
const badgeRadius = Math.max(11 * scale, crop.w / 60);

const rect = ({ x, y, w, h }, attributes) =>
	`<rect x="${x - crop.x}" y="${y - crop.y}" width="${w}" height="${h}" rx="${radius}" ${attributes}/>`;

const badge = (spot, index) => {
	const cx = spot.badgeX - crop.x;
	const cy = spot.badgeY - crop.y;
	return `<circle cx="${cx}" cy="${cy}" r="${badgeRadius}" fill="${RING}" stroke="white" stroke-width="${ringWidth / 2}"/>
		<text x="${cx}" y="${cy}" dy="0.36em" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-weight="bold" font-size="${badgeRadius * 1.3}" fill="black">${index + 1}</text>`;
};

const overlay = `<svg xmlns="http://www.w3.org/2000/svg" width="${crop.w}" height="${crop.h}">
	<mask id="spots">
		<rect width="100%" height="100%" fill="white"/>
		${spots.map((spot) => rect(spot, 'fill="black"')).join('')}
	</mask>
	<rect width="100%" height="100%" fill="black" fill-opacity="${DIM}" mask="url(#spots)"/>
	${spots.map((spot) => rect(spot, `fill="none" stroke="${RING}" stroke-width="${ringWidth}"`)).join('')}
	${values.number ? spots.map(badge).join('') : ''}
</svg>`;

let image = sharp(input).extract({ left: crop.x, top: crop.y, width: crop.w, height: crop.h });
if (spots.length) image = image.composite([{ input: Buffer.from(overlay) }]);
await image.png({ compressionLevel: 9 }).toFile(output);
