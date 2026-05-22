import { prisma } from '../db';

export class MemberService {
    static async getAllMembers() {
        const members = await prisma.member.findMany({
            include: {
                borrows: { where: { status: 'BORROWED' } }
            }
        });

        return members.map(member => ({
            code: member.code,
            name: member.name,
            borrowedBooksCount: member.borrows.length,
            isPenalized: member.penaltyEndDate && new Date() < new Date(member.penaltyEndDate) ? true : false
        }));
    }

    static async borrowBook(memberCode: string, bookCode: string) {
        const member = await prisma.member.findUnique({
            where: { code: memberCode },
            include: { borrows: { where: { status: 'BORROWED' } } }
        });

        if (!member) throw new Error("Member tidak ditemukan");
        if (member.penaltyEndDate && new Date() < new Date(member.penaltyEndDate)) {
            throw new Error("Member sedang dalam masa penalti, tidak bisa meminjam");
        }
        if (member.borrows.length >= 2) {
            throw new Error("Member tidak boleh meminjam lebih dari 2 buku");
        }

        const book = await prisma.book.findUnique({
            where: { code: bookCode },
            include: { borrows: { where: { status: 'BORROWED' } } }
        });

        if (!book) throw new Error("Buku tidak ditemukan");
        if (book.stock - book.borrows.length <= 0) {
            throw new Error("Buku sedang dipinjam oleh member lain");
        }

        return await prisma.borrowRecord.create({
            data: { memberCode, bookCode, status: 'BORROWED' }
        });
    }

    static async returnBook(memberCode: string, bookCode: string) {
        const record = await prisma.borrowRecord.findFirst({
            where: { memberCode, bookCode, status: 'BORROWED' }
        });

        if (!record) throw new Error("Record peminjaman tidak ditemukan/buku bukan pinjaman member");

        const now = new Date();
        const borrowDate = new Date(record.borrowDate);
        const diffTime = Math.abs(now.getTime() - borrowDate.getTime());
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        let penaltyEndDate = null;
        if (diffDays > 7) {
            penaltyEndDate = new Date();
            penaltyEndDate.setDate(penaltyEndDate.getDate() + 3); 
        }

        await prisma.$transaction([
            prisma.borrowRecord.update({
                where: { id: record.id },
                data: { status: 'RETURNED', returnDate: now }
            }),
            ...(penaltyEndDate ? [
                prisma.member.update({
                    where: { code: memberCode },
                    data: { penaltyEndDate }
                })
            ] : [])
        ]);

        return { message: "Buku dikembalikan", isPenalized: !!penaltyEndDate };
    }
}