import https from 'https';

const searchUrl = 'https://www.pinterest.com/search/pins/?q=royal%20enfield%20gt%20650%20accessories';

https.get(searchUrl, (res) => {
  let data = '';
  res.on('data', (chunk) => { data += chunk; });
  res.on('end', () => {
    const matches = [...data.matchAll(/https:\/\/i\.pinimg\.com\/736x\/[a-f0-9\/]+\.jpg/g)];
    const unique = [...new Set(matches.map(m => m[0]))];
    console.log("FOUND PINTEREST LINKS:");
    console.log(unique.slice(0, 15).join('\n'));
  });
}).on('error', (err) => {
  console.log("Error: " + err.message);
});
