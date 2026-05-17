import 'dotenv/config'
import express from 'express';
import connectDB from './config/db.js';
import bookRoutes from './routes/bookRoutes.js';
import cors from 'cors';

const app = express();

const port = process.env.PORT || 5000;

app.use(express.json({ limit: '25mb' }));
app.use(cors());

app.use('/books', bookRoutes);

app.get('/', (req, res) => {
    res.send('Hello, World!');
});

const start = async () => {
    try {
        await connectDB();
        app.listen(port, () => {
            console.log(`Server is running on port ${port}`);
        });
    } catch (err) {
        console.error('Error starting server:', err);
        process.exit(1);
    }
};

start();
// mongoose.connect(process.env.MONGO_URI)
//     .then(() => {
//         console.log('Connected to MongoDB');
//         app.listen(PORT, () => {
//             console.log(`Server is running on port ${PORT}`);
//         });
//     })
//     .catch((err) => {
//         console.error('Error connecting to MongoDB:', err);
//     });
