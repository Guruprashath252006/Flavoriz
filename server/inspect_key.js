import dotenv from 'dotenv';
import fs from 'fs';
dotenv.config();

function inspectKey() {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
        console.log('Key NOT FOUND');
        return;
    }

    let hex = '';
    for (let i = 0; i < key.length; i++) {
        hex += key.charCodeAt(i).toString(16) + ' ';
    }

    fs.writeFileSync('key_hex_log.txt', `Length: ${key.length}\nHex: ${hex}\nStarts with: ${key.substring(0, 5)}`);
    console.log('Hex log written.');
}

inspectKey();
