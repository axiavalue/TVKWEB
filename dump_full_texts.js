import fs from 'fs';

const content = fs.readFileSync('original_index.js', 'utf8');

// We want to capture user-facing text strings
// A user-facing string:
// - is between double/single quotes or backticks
// - is at least 12 characters long
// - contains spaces
// - doesn't contain typical minified js syntax like "+", "===", "typeof", ";" at the end, etc.
// - doesn't look like an SVG path (e.g. starting with M, C, H, L, V, Z)
// - is not a react internal event name or attribute name
const regex = /(["'`])((?:[^\\]|\\.)*?)\1/g;
const strings = new Set();
let match;

const blacklistedKeywords = [
  'use href', 'viewBox', 'path d=', 'stroke-', 'fill-', 'align-', 'justify-', 
  'cursor-', 'pointer-', 'padding-', 'margin-', 'border-', 'bg-', 'text-',
  'px ', 'mx ', 'my ', 'py ', 'gap-', 'h-full', 'w-full', 'hidden', 'flex',
  'grid', 'shadow-', 'rounded-', 'transition-', 'duration-', 'ease-', 'opacity-',
  'scale-', 'hover:', 'md:', 'sm:', 'lg:', 'xl:', 'focus:', 'active:', 'inline-flex',
  'items-center', 'justify-between', 'font-', 'leading-', 'tracking-', 'mb-', 'mt-',
  'mx-auto'
];

while ((match = regex.exec(content)) !== null) {
  const str = match[2];
  if (str.length > 10 && str.includes(' ')) {
    // Check if it's blacklisted
    let isBlacklisted = false;
    for (const kw of blacklistedKeywords) {
      if (str.includes(kw)) {
        isBlacklisted = true;
        break;
      }
    }
    // Filter SVG path letters like "M12 2C6.48 2"
    if (/^[MmLlHhVvCcSsQqTtAaZz0-9\s,\.\-]+$/.test(str) && str.includes(',') && str.match(/[a-zA-Z]/g)?.length < 5) {
      isBlacklisted = true;
    }
    
    if (!isBlacklisted) {
      strings.add(str.trim());
    }
  }
}

const stringsArray = Array.from(strings);
stringsArray.sort((a, b) => b.length - a.length); // Sort from longest to shortest

console.log(`Found ${stringsArray.length} readable text strings. Writing to extracted_strings_robust.txt...`);
fs.writeFileSync('extracted_strings_robust.txt', stringsArray.join('\n\n'));
console.log("Extracted robust strings successfully written.");
