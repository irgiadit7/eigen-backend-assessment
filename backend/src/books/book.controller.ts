import { Request, Response } from 'express';
import { BookService } from './book.service';

export class BookController {
    static async getBooks(req: Request, res: Response) {
        try {
            const books = await BookService.getAllBooks();
            res.status(200).json({
                message: "Success fetch books",
                data: books
            });
        } catch (error: any) {
            res.status(500).json({ error: error.message });
        }
    }
}