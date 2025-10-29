import Url from '../model/Url.js';
import { generateShortCode } from '../utils/helper.js';

export const createShortUrl = async (originalUrl) => {
    try {
        // Generate unique short code
        const shortCode = generateShortCode();

        // Save to database
        const newUrl = await Url.create({ originalUrl, shortCode });

        return { success: true, data: newUrl };
    } catch (error) {
        return { success: false, error: error.message };
    }
};

export const getOriginalUrl = async (shortCode) => {
    try {
        const url = await Url.findOne({ where: { shortCode } });

        if (!url) {
            return { success: false, error: 'URL not found' };
        }

        // Count the click
        url.clicks += 1;
        await url.save();

        return { success: true, data: url };
    } catch (error) {
        return { success: false, error: error.message };
    }
};
