import express from 'express';
import { Book } from '../models/bookModel.js';

const router = express.Router();

const buildBookPayload = (body) => {
    const title = body.title?.trim();
    const author = body.author?.trim();
    const rawPublishYear = typeof body.publishYear === 'string'
        ? body.publishYear.trim()
        : body.publishYear;
    const rawBookPdf = typeof body.bookPdf === 'string' ? body.bookPdf.trim() : '';
    const rawPdfName = typeof body.pdfName === 'string' ? body.pdfName.trim() : '';
    const rawBookImage = typeof body.bookImage === 'string' ? body.bookImage.trim() : '';
    const rawImageName = typeof body.imageName === 'string' ? body.imageName.trim() : '';

    if (!title || !author) {
        return {
            error: 'Title and author are required.'
        };
    }

    let publishYear;
    if (rawPublishYear !== undefined && rawPublishYear !== null && rawPublishYear !== '') {
        const parsedYear = Number(rawPublishYear);
        if (!Number.isInteger(parsedYear) || parsedYear < 0) {
            return {
                error: 'Publish year must be a valid positive year.'
            };
        }
        publishYear = parsedYear;
    }

    if (rawBookPdf && !rawBookPdf.startsWith('data:application/pdf')) {
        return {
            error: 'Book PDF must be a valid PDF data URL.'
        };
    }

    if (rawPdfName && !rawBookPdf) {
        return {
            error: 'A PDF name cannot be saved without a PDF file.'
        };
    }

    if (rawBookImage && !rawBookImage.startsWith('data:image/')) {
        return {
            error: 'Book image must be a valid image data URL.'
        };
    }

    if (rawImageName && !rawBookImage) {
        return {
            error: 'An image name cannot be saved without an image file.'
        };
    }

    return {
        payload: {
            title,
            author,
            ...(publishYear !== undefined ? { publishYear } : {}),
            bookPdf: rawBookPdf,
            pdfName: rawBookPdf ? rawPdfName : '',
            bookImage: rawBookImage,
            imageName: rawBookImage ? rawImageName : ''
        }
    };
};

router.post('/', async (req, res) => {
    try {
        const { payload, error } = buildBookPayload(req.body);
        if (error) {
            return res.status(400).json({ error });
        }
        const book = await Book.create(payload);
        res.status(201).json(book);
    } catch (err) {
        console.error('Error:', err);
        res.status(500).json({ error: 'An error occurred' });
    }
})

router.get('/', async (req, res) => {
    try {
        const books = await Book.find().sort({ updatedAt: -1, createdAt: -1 });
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
        const { payload, error } = buildBookPayload(req.body);
        if (error) {
            return res.status(400).json({ error });
        }
        const { id } = req.params;

        const result = await Book.findByIdAndUpdate(id, payload, {
            new: true,
            runValidators: true
        });

        if (!result) {
            return res.status(404).json({ error: 'Book not found' });
        }
        return res.status(200).json(result);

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
