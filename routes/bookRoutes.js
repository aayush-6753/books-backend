import express from 'express';
import { Book } from '../models/bookModel.js';

const router = express.Router();


router.post('/', async (req, res) => {

    try {

        if (!req.body.title || !req.body.author || !req.body.publishYear) {
            return res.status(400).json({ error: 'Missing required fields' });
        }

        const newbook = {
            title: req.body.title,
            author: req.body.author,
            publishYear: req.body.publishYear
        };

        const book = await Book.create(newbook);
        res.status(201).json(book);

    } catch (err) {

        console.error('Error:', err);
        res.status(500).json({ error: 'An error occurred' });

    }
})

router.get('/', async (req, res) => {
    try {
        const books = await Book.find();
        res.json(books);
    } catch (err) {
        console.error('Error:', err);
        res.status(500).json({ error: 'An error occurred' });
    }
})

router.get('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const book = await Book.findById(id);
        if (!book) {
            return res.status(404).json({ error: 'Book not found' });
        }
        return res.json(book);
    } catch (err) {
        console.error('Error:', err);
        res.status(500).json({ error: 'An error occurred' });
    }
})

router.put('/:id', async (req, res) => {
    try {
        if (!req.body.title || !req.body.author || !req.body.publishYear) {
            return res.status(400).json({ error: 'Missing required fields' });
        }
        const { id } = req.params;

        const result = await Book.findByIdAndUpdate(id, req.body);

        if (!result) {
            return res.status(404).json({ error: 'Book not found' });
        }
        return res.status(200).json({ message: 'Book updated successfully' });

    } catch (err) {
        console.error('Error:', err);
        res.status(500).json({ error: 'An error occurred' });
    }
})

router.delete('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const result = await Book.findByIdAndDelete(id);
        if (!result) {
            return res.status(404).json({ error: 'Book not found' });
        }
        return res.status(200).json({ message: 'Book deleted successfully' });
    } catch (err) {
        console.error('Error:', err);
        res.status(500).json({ error: 'An error occurred' });
    }
})

export default router;