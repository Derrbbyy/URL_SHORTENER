import express from 'express';
import path from 'path';
import { connectDatabase } from './src/config/db.js';
import urlRoutes from './src/routes/urlRoute.js';

const app = express();
const PORT = 3000;

// Setup
app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Routes
app.get('/', (req, res) => {
    res.render('index', {
        error: null,
        shortUrl: null
    });
});

app.use('/', urlRoutes);

// Start server
const startServer = async () => {
    try {
        await connectDatabase();
        app.listen(PORT, () => {
            console.log(`Server running at http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error('Failed to start:', error);
    }
};

startServer();
