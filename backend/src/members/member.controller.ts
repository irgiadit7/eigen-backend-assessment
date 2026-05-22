import { Request, Response } from 'express';
import { MemberService } from './member.service';

export class MemberController {
    static async getMembers(req: Request, res: Response) {
        try {
            const members = await MemberService.getAllMembers();
            res.status(200).json({ data: members });
        } catch (error: any) {
            res.status(500).json({ error: error.message });
        }
    }

    static async borrowBook(req: Request, res: Response) {
        try {
            const { memberCode, bookCode } = req.body;
            const result = await MemberService.borrowBook(memberCode, bookCode);
            res.status(200).json({ message: "Buku berhasil dipinjam", data: result });
        } catch (error: any) {
            res.status(400).json({ error: error.message });
        }
    }

    static async returnBook(req: Request, res: Response) {
        try {
            const { memberCode, bookCode } = req.body;
            const result = await MemberService.returnBook(memberCode, bookCode);
            res.status(200).json(result);
        } catch (error: any) {
            res.status(400).json({ error: error.message });
        }
    }
}