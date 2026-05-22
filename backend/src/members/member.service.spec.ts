import { MemberService } from './member.service';
import { prisma } from '../db';

jest.mock('../db', () => ({
  prisma: {
    member: {
      findUnique: jest.fn(),
    },
    book: {
      findUnique: jest.fn(),
    },
    borrowRecord: {
      create: jest.fn(),
    },
  },
}));

describe('MemberService - Borrow Book Unit Test', () => {
  it('Harus gagal jika member meminjam lebih dari 2 buku', async () => {
    (prisma.member.findUnique as jest.Mock).mockResolvedValue({
      code: 'M001',
      name: 'Angga',
      penaltyEndDate: null,
      borrows: [{ id: 1 }, { id: 2 }],
    });

    await expect(MemberService.borrowBook('M001', 'JK-45'))
      .rejects
      .toThrow('Member tidak boleh meminjam lebih dari 2 buku');
  });

  it('Harus gagal jika member sedang dalam masa penalti denda', async () => {
    const besok = new Date();
    besok.setDate(besok.getDate() + 1);

    (prisma.member.findUnique as jest.Mock).mockResolvedValue({
      code: 'M001',
      name: 'Angga',
      penaltyEndDate: besok,
      borrows: [],
    });

    await expect(MemberService.borrowBook('M001', 'JK-45'))
      .rejects
      .toThrow('Member sedang dalam masa penalti, tidak bisa meminjam');
  });
});