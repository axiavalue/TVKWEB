import https from 'https';
import fs from 'fs';
import path from 'path';

function fetchFile(url, dest) {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      if (res.statusCode !== 200) {
        reject(new Error(`Failed to fetch ${url}: ${res.statusCode}`));
        return;
      }
      const file = fs.createWriteStream(dest);
      res.pipe(file);
      file.on('finish', () => {
        file.close();
        resolve(dest);
      });
    }).on('error', (err) => {
      reject(err);
    });
  });
}

async function main() {
  const commit = 'ba386152f346d87687c581fbdb6f4b0c47830dbe';
  const repo = 'axiavalue/tvk';
  const files = [
    {
      url: `https://raw.githubusercontent.com/${repo}/${commit}/prasannatvk.com/index.html`,
      dest: 'original_index.html'
    },
    {
      url: `https://raw.githubusercontent.com/${repo}/${commit}/prasannatvk.com/assets/index-Cmffc_3S.css`,
      dest: 'original_index.css'
    },
    {
      url: `https://raw.githubusercontent.com/${repo}/${commit}/prasannatvk.com/assets/index-wdXzjCsW.js`,
      dest: 'original_index.js'
    }
  ];

  for (const f of files) {
    console.log(`Fetching ${f.url}...`);
    try {
      await fetchFile(f.url, f.dest);
      console.log(`Saved to ${f.dest}`);
    } catch (e) {
      console.error(`Error saving ${f.url}:`, e.message);
    }
  }
}

main();
