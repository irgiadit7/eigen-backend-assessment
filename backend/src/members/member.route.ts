import { Router } from 'express';
import { MemberController } from './member.controller';

const router = Router();

router.get('/', MemberController.getMembers);
router.post('/borrow', MemberController.borrowBook);
router.post('/return', MemberController.returnBook);

export default router;