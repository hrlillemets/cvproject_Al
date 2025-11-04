const fs = require('fs');
const path = require('path');

const imagesFolder = path.join(__dirname, '../images');

const album = fs.readdirSync (imagesFolder)
    .filter(file => /\.(jpg|png|gif)$/i.test(file))
    .map(file => `images/${file}`);

const jsContent = `const album = ${JSON.stringify(album, null, 2)};`;

fs.writeFileSync('js/generatedalbum.js', jsContent);

console.log('generatedalbum.js file created with image paths');