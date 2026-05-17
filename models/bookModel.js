import mongoose from "mongoose";

export const bookSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true
        },
        author: {
            type: String,
            required: true,
            trim: true
        },
        publishYear: {
            type: Number,
            required: false,
            min: 0
        },
        bookPdf: {
            type: String,
            default: ''
        },
        pdfName: {
            type: String,
            default: '',
            trim: true
        },
        bookImage: {
            type: String,
            default: ''
        },
        imageName: {
            type: String,
            default: '',
            trim: true
        }
    },
    {
        timestamps: true
    }
)

export const Book = mongoose.model('Book', bookSchema);
