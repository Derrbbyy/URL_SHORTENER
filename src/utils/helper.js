import fs from "fs";


export function generateCode() {
    return Math.random().toString(36).substring(2, 8);
}

export function loadUrls() {
    try {
        return JSON.parse(fs.readFileSync('urls.json', 'utf8'));
    } catch {
        return [];
    }
}

export function saveUrls(urls) {
    fs.writeFileSync('urls.json', JSON.stringify(urls, null, 2));
}