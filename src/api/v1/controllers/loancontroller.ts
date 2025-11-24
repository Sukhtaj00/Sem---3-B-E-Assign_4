import { Request, Response, NextFunction } from "express";
import { HTTP_STATUS  } from "../../../constants/httpConstants";
 
 /**
* get all loans applications
* @param req - The express Request
* @param res  - The express Response
* @param next - The express middleware chaining function
*/

export const getAllLoans = async (
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        res.status(HTTP_STATUS.OK).json({
            success: true,
            message: "Loan Applications retrieved successfully.",
            data: [{
                id: '1',
                name: 'hello',
                amount: 20000,
                applicationStatus: 'pending', 
            },
            {
                id: '2',
                name: 'world',
                amount: 24000,
                applicationStatus: 'not reviewed',
            }
        ]
        });
    } catch (error: unknown) {
        next(error);
    }
};

/**
* this creates new loan application
* @param req - The express Request
* @param res  - The express Response
* @param next - The express middleware chaining function
*/
 
export const createLoan = async (
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        res.status(HTTP_STATUS.CREATED).json({
            success: true,
            message: "loan application created successfully.",
            data: {
                id: '3',
                name: 'sukh',
                amount: 20000,
                applicationStatus: 'pending',
            },
        });
    } catch (error: unknown) {
        next(error);
    }
};

/**
* loan application review
* @param req - The express Request
* @param res  - The express Response
* @param next - The express middleware chaining function
*/
export const reviewLoan = async (
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        res.status(HTTP_STATUS.OK).json({
            success: true,
            message: 'loan application reviewed successfully.',
            data: {
                id: '1',
                status: 'pending',
                verification: 'verfied',
            },
        });
    } catch (error: unknown) {
        next(error);
    }
};

/**
* approve loan application
* @param req - The express Request
* @param res  - The express Response
* @param next - The express middleware chaining function
*/
export const approveLoan = async (
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        res.status(HTTP_STATUS.OK).json({
            success: true,
            message: 'loan application approved successfully',
            data: {
                id: '1',
                status: 'approved',
                verificifation: 'everything is good to approve loan',
            },
        });
    } catch (error: unknown) {
        next(error);
    }
};