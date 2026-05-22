import { prisma } from '../db';

export class BookService {
    static async getAllBooks() {
        const books = await prisma.book.findMany({
            include: {
                borrows: {
                    where: { status: 'BORROWED' }
                }
            }
        });

        return books.map(book => ({
            code: book.code,
            title: book.title,
            author: book.author,
            availableStock: book.stock - book.borrows.length
        }));
    }
}