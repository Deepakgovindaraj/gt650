import https from 'https';

const searchUrl = 'https://html.duckduckgo.com/html/?q=site:i.pinimg.com/736x+motorcycle+accessories';

https.get(searchUrl, {
  headers: {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'
  }
}, (res) => {
  let data = '';
  res.on('data', (chunk) => { data += chunk; });
  res.on('end', () => {
    // Look for i.pinimg.com links that usually appear in text or hrefs
    const matches = [...data.matchAll(/https:\/\/i\.pinimg\.com\/736x\/[a-f0-9\/]+\.jpg/g)];
    const unique = [...new Set(matches.map(m => m[0]))];
    console.log("FOUND LINKS:");
    console.log(unique.slice(0, 15).join('\n'));
  });
}).on('error', (err) => {
  console.log("Error: " + err.message);
});
