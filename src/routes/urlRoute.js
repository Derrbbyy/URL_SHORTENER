import express from 'express';
import { createShortUrl, getOriginalUrl } from '../Controller/urlController.js';

const router = express.Router();

// Create short URL
router.post('/shorten', async (req, res) => {
    const { longUrl } = req.body;
    const result = await createShortUrl(longUrl);

    if (result.success) {
        const shortUrl = `${result.data.shortCode}`;
        res.render('index', {
            error: null,
            shortUrl: shortUrl
        });
    } else {
        res.render('index', {
            error: result.error,
            shortUrl: null
        });
    }
});


// Redirect to original URL
router.get('/:shortCode', async (req, res) => {
    const { shortCode } = req.params;
    const result = await getOriginalUrl(shortCode);

    if (result.success) {
        res.redirect(result.data.originalUrl);
    } else {
        res.status(404).send('URL not found');
    }
});

export default router;
