import express, { Router } from 'express';
import * as loanController from '../controllers/loancontroller';
import authenticate from "../middleware/authenticate";
import isAuthorized from "../middleware/authorize";
import { AuthorizationOptions } from "../models/authorizationOptions";

const router: Router = express.Router();

// POST /api/v1/loans - Create loan (user)
router.post('/',
    authenticate,
    isAuthorized({ hasRole: ["admin", "manager"]} as AuthorizationOptions),
    loanController.createLoan);

// GET /api/v1/loans - Get all loans (officer)
router.get('/', loanController.getAllLoans);

// PUT /api/v1/loans/:id/review - Review loan (officer)
router.post('/:id/review',
    authenticate,
    isAuthorized({ hasRole: ["admin", "manager"]} as AuthorizationOptions), 
    loanController.reviewLoan);

// PUT /api/v1/loans/:id/approve - Approve loan (manager)
router.put('/:id/approve',
    authenticate,
    isAuthorized({ hasRole: ["admin", "manager"]} as AuthorizationOptions), 
    loanController.approveLoan);

export default router;