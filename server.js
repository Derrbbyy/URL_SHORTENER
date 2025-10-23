import express from "express";
import router from "./src/routes/urlRoute.js";

const app = express();
const PORT = 4000;

app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));
app.use(express.json());


// Route 1: Homepage - Show the form
app.get('/', (req, res) => {
    res.render('index', { shortUrl: null, error: null });
});

// Route 2: Shorten URL - Process the form
app.use('/',router)


app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});