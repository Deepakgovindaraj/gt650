const https = require('https');

const PINTEREST_LINKS = [
  'https://i.pinimg.com/originals/70/54/a9/7054a9ebf8ab1e8c78b7dfb6ea7781bb.jpg',
  'https://i.pinimg.com/736x/73/fc/2f/73fc2fb59ccd247a0c6291faba9106c8.jpg',
  'https://i.pinimg.com/736x/4b/73/e8/4b73e8c7e43a1c3c85a4e0e0b3b2c9f1.jpg',
  'https://i.pinimg.com/736x/8e/a2/e8/8ea2e824be468aafd5f3e2056c097c9a.jpg',
  'https://i.pinimg.com/736x/62/62/da/6262daa868cc020d912429fec5458cf5.jpg',
  'https://i.pinimg.com/736x/6d/c4/e2/6dc4e23730e71690e0b740523ed6360b.jpg',
  'https://i.pinimg.com/736x/a3/bf/96/a3bf963e634ed15f8a09f87c9f872c0c.jpg',
  'https://i.pinimg.com/736x/0a/dc/a5/0adca58d7c49e7a4f91b6de813ed0088.jpg',
  'https://i.pinimg.com/736x/a3/7b/7a/a37b7a13d7890f5c12803b98c3637172.jpg',
  'https://i.pinimg.com/736x/90/96/49/9096496b411139fb6360f9abc9c8cebb.jpg',
  'https://i.pinimg.com/736x/62/63/04/62630441d6688f11dabb7f1137072558.jpg',
  'https://i.pinimg.com/736x/74/cb/8d/74cb8da114884fa52e3a14a932d0255f.jpg',
  'https://i.pinimg.com/736x/62/eb/4c/62eb4cc4f971f11463133604928221b0.jpg',
  'https://i.pinimg.com/736x/c2/b6/1f/c2b61fa6931554825d7efdbed0cdf229.jpg',
  'https://i.pinimg.com/736x/f3/e3/80/f3e380d92842e6ca1ea096b4ce0844c1.jpg'
];

PINTEREST_LINKS.forEach(url => {
  https.get(url, (res) => {
    console.log(`${res.statusCode} - ${url}`);
  }).on('error', (e) => {
    console.error(`Error ${url}: ${e.message}`);
  });
});
