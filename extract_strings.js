import fs from 'fs';

const content = fs.readFileSync('original_index.js', 'utf8');

// Let's find all chunks that look like text or strings.
// Since it's minified React, there will be long literal strings, block texts, objects, etc.
// Let's look for sections which are common in portfolios (e.g. "About", "Political", "Autobourn", "Velachery", etc.)

console.log("Analyzing JS file size:", content.length, "chars");

// Let's write a regex to find strings inside quotes.
// Or we can search for specific words and output their context (+/- 100 characters)
const keywords = [
  'Prasanna', 'Autobourn', 'Tamilaga', 'Kazhagam', 'Velachery', 'contact', 'Chennai', 
  'welfare', 'service', 'education', 'youth', 'leader', 'autobourn', 'vehicle', 'car'
];

for (const kw of keywords) {
  let idx = 0;
  console.log(`\n--- Matches for "${kw}": ---`);
  const found = [];
  while ((idx = content.indexOf(kw, idx)) !== -1) {
    const start = Math.max(0, idx - 80);
    const end = Math.min(content.length, idx + kw.length + 80);
    const snippet = content.substring(start, end).replace(/\n/g, ' ');
    found.push(`...${snippet}...`);
    idx += kw.length;
    if (found.length >= 8) break; // Limit per keyword to prevent flooding
  }
  found.forEach((f, i) => console.log(`  ${i+1}: ${f}`));
}
