import { Request, Response, NextFunction } from "express";
import { HTTP_STATUS  } from "../../../constants/httpConstants";
 
 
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