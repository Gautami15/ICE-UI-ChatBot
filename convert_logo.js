const fs = require('fs');
const imagePath = './qualicomLogo.png'; 

try {
    const imageBuffer = fs.readFileSync(imagePath);
    const base64String = imageBuffer.toString('base64');
    const dataUri = `data:image/jpeg;base64,${base64String}`; 

    console.log('--- BASE64 LOGO STRING START ---');
    console.log(dataUri);
    console.log('--- BASE64 LOGO STRING END ---');

} catch (error) {
    console.error(`Error reading file: ${error.message}`);
}