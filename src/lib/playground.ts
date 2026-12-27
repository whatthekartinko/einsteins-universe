export interface Example {
  id: string;
  title: string;
  description: string;
  code: string;
}

export const playgroundExamples: Example[] = [
  {
    id: 'hello-space',
    title: 'Hello, Universe!',
    description: 'Your first program: print messages to the output panel using console.log.',
    code: `// Welcome to the Coding Playground!
// console.log() prints a message to the output panel.

console.log("Hello, Universe!");

const astronaut = "Einstein";
console.log("Greetings from " + astronaut + "!");

// Try changing the text above, then press Run Code.`,
  },
  {
    id: 'light-speed',
    title: 'How Long Does Sunlight Take to Reach Earth?',
    description: "Use the real speed of light to compute light's travel time from the Sun.",
    code: `// The speed of light in kilometers per second
const SPEED_OF_LIGHT = 299792.458; // km/s

// Average distance from Earth to the Sun
const distanceToSun = 149600000; // km

// time = distance / speed
const travelTimeSeconds = distanceToSun / SPEED_OF_LIGHT;
const travelTimeMinutes = travelTimeSeconds / 60;

console.log("Distance to the Sun: " + distanceToSun.toLocaleString() + " km");
console.log("Travel time: " + travelTimeSeconds.toFixed(1) + " seconds");
console.log("That is about " + travelTimeMinutes.toFixed(2) + " minutes.");

// Try it for the Moon (384,400 km away)!`,
  },
  {
    id: 'time-dilation',
    title: 'Time Dilation Machine',
    description: 'Compute how much a fast spaceship slows time, using the Lorentz factor.',
    code: `// Time dilation: a moving clock runs slow.
// The Lorentz factor: gamma = 1 / sqrt(1 - v^2/c^2)

const C = 299792.458; // speed of light in km/s

function timeDilation(speedKmS, earthYears) {
  const fraction = speedKmS / C;
  const gamma = 1 / Math.sqrt(1 - fraction * fraction);
  const shipYears = earthYears / gamma;
  return { gamma, shipYears };
}

// A ship at 99% of light speed, traveling for 10 Earth years
const result = timeDilation(0.99 * C, 10);

console.log("Lorentz factor: " + result.gamma.toFixed(3));
console.log("Earth years passed: 10");
console.log("Years felt on the ship: " + result.shipYears.toFixed(2));

// Try raising the speed to 0.999 * C and run again!`,
  },
  {
    id: 'photon-echo',
    title: 'Light Distances Table',
    description: 'Use a loop to print how long light takes to reach each planet in the Solar System.',
    code: `// How many minutes does sunlight take to reach each planet?
const SPEED_OF_LIGHT = 299792.458; // km/s

const planets = [
  { name: "Mercury", distanceKm: 57900000 },
  { name: "Venus",   distanceKm: 108200000 },
  { name: "Earth",   distanceKm: 149600000 },
  { name: "Mars",    distanceKm: 227900000 },
  { name: "Jupiter", distanceKm: 778500000 },
];

for (const planet of planets) {
  const minutes = (planet.distanceKm / SPEED_OF_LIGHT) / 60;
  console.log(planet.name.padEnd(8) + " : " + minutes.toFixed(1) + " light-minutes from the Sun");
}

console.log("All of these are just a few hours at light speed.");
console.log("The nearest star? Over 4 years of travel at the SAME speed!");`,
  },
];

// Run user code in this page with a captured console.
// Runs synchronously via new Function; errors are caught and shown in the output.
export function executeUserCode(source: string): string[] {
  const lines: string[] = [];
  const format = (value: unknown): string => {
    if (typeof value === 'string') return value;
    if (value === null) return 'null';
    if (value === undefined) return 'undefined';
    try {
      return JSON.stringify(value);
    } catch {
      return String(value);
    }
  };
  const sandboxConsole = {
    log: (...args: unknown[]) => lines.push(args.map(format).join(' ')),
    warn: (...args: unknown[]) => lines.push('⚠ ' + args.map(format).join(' ')),
    error: (...args: unknown[]) => lines.push('✖ ' + args.map(format).join(' ')),
    info: (...args: unknown[]) => lines.push(args.map(format).join(' ')),
  };

  try {
    const fn = new Function('console', '"use strict";\n' + source);
    fn(sandboxConsole);
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    lines.push(`✖ Error: ${message}`);
  }

  return lines;
}
