import express from "express";

import { generateCode, loadUrls, saveUrls } from "../utils/helper.js";
const router = express.Router();


router.post("/shorten",(req,res)=>{

  const { longUrl } = req.body;

    if (!longUrl) {
        return res.render('index', { shortUrl: null, error: 'Please enter a URL' });
    }

    // Load existing URLs
    const urls = loadUrls();

    // Generate unique code
    let code;
    do {
        code = generateCode();
    } while (urls.find(url => url.code === code));

    // Create new URL object
    const newUrl = {
        code: code,
        url: longUrl,
        createdAt: new Date().toISOString()
    };

    // Add to array and save
    urls.push(newUrl);
    saveUrls(urls);

    // Show result - FIXED PORT
    const shortUrl = `${code}`;
    res.render('index', { shortUrl: shortUrl, error: null });


});


router.get("/:code",(req,res)=>{

    const { code } = req.params;
    const urls = loadUrls();

    // Find the URL
    const urlObj = urls.find(url => url.code === code);

    if (urlObj) {
        // Redirect to original URL
        res.redirect(urlObj.url);
    } else {
        // Code not found
        res.status(404).send('Short URL not found');
    }


})





export default router;