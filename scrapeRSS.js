import https from 'https';
import xml2js from 'xml2js';

// Random motorcycle boards
const rssUrl = 'https://www.pinterest.com/pinning/motorcycles.rss';

https.get(rssUrl, (res) => {
  let data = '';
  res.on('data', (chunk) => { data += chunk; });
  res.on('end', () => {
    console.log("Got RSS data. Length: " + data.length);
    const matches = [...data.matchAll(/https:\/\/i\.pinimg\.com\/[a-zA-Z0-9\/x]+\.jpg/g)];
    const unique = [...new Set(matches.map(m => m[0]))];
    console.log(unique.slice(0, 15).join('\n'));
  });
}).on('error', (err) => {
  console.log("Error: " + err.message);
});
