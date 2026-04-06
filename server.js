const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');

dotenv.config();
connectDB();

const app = express();

const allowedOrigins = [
	...(process.env.CLIENT_URLS || '')
		.split(',')
		.map((origin) => origin.trim())
		.filter(Boolean),
	process.env.CLIENT_URL,
	'https://salehinrifat.shop',
	'https://www.salehinrifat.shop',
	'https://sobarschool.netlify.app',
].filter(Boolean);

app.use(cors({
	origin(origin, callback) {
		// Allow non-browser clients (e.g., curl/Postman) and same-origin requests.
		if (!origin) {
			return callback(null, true);
		}

		if (allowedOrigins.includes(origin)) {
			return callback(null, true);
		}

		return callback(new Error('Not allowed by CORS'));
	},
}));
app.use(express.json());

app.use('/api/auth',      require('./routes/authRoutes'));
app.use('/api/notices',   require('./routes/noticeRoutes'));
app.use('/api/gallery',   require('./routes/galleryRoutes'));
app.use('/api/academics', require('./routes/academicRoutes'));
app.use('/api/results',   require('./routes/resultRoutes'));
app.use('/api/upload',    require('./routes/uploadRoutes'));
app.use('/api/content',   require('./routes/siteContentRoutes'));

app.get('/', (req, res) => res.json({ message: 'School API running' }));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
