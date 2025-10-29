# URL Shortener

Convert long URLs into short, shareable links with click tracking using MySQL database.

## Features

- **Shorten URLs**: Convert long URLs into short links
- **Click Tracking**: Track how many times each link is clicked
- **Auto Redirect**: Automatically redirect to original URLs
- **MySQL Database**: P storage with database


## Tech Stack

- **Backend**: Node.js, Express.js
- **Database**: MySQL with Sequelize ORM
- **Frontend**: EJS templates with Tailwind CSS

## Setup

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure database**
   - Update `.env` file with your MySQL credentials:
   ```
   DB_NAME=url_shortener
   DB_USER=your_username
   DB_PASSWORD=your_password
   DB_HOST=localhost
   DB_PORT=3306
   ```

3. **Start the application**
   ```bash
   npm start


4. **Access the app**
   - Open browser: `http://localhost:3000`

## Usage

1. Enter long URL in the form
2. Click "Shorten URL" button
3. Copy and share the short link
4. Clicks are tracked automatically

## API Endpoints

- `GET /` - Home page with form
- `POST /shorten` - Create short URL
- `GET /:shortCode` - Redirect to original URL

## Example

**Input**: `https://www.example.com/very/long/url/path`  
**Output**: `http://localhost:3000/abc123`

