import express, { Router } from 'express';
import * as loanController from '../controllers/loancontroller';
 
const router: Router = express.Router();
 
// POST /api/v1/loans - Create loan (user)
router.post('/', loanController.createLoan);
 
// GET /api/v1/loans - Get all loans (officer)
router.get('/', loanController.getAllLoans);
 
// PUT /api/v1/loans/:id/review - Review loan (officer)
router.put('/:id/review', loanController.reviewLoan);
 
// PUT /api/v1/loans/:id/approve - Approve loan (manager)
router.put('/:id/approve', loanController.approveLoan);
 
export default router;