import { Request, Response, NextFunction } from "express";
import { HTTP_STATUS } from "../src/constants/httpConstants";
import * as loanController from "../src/api/v1/controllers/loancontroller";
 
describe("Loan Controller", () => {
    let mockReq: Partial<Request>;
    let mockRes: Partial<Response>;
    let mockNext: NextFunction;
 
    // Reusable mocks for any controller tests
    beforeEach(() => {
        jest.clearAllMocks();
        mockReq = { params: {}, body: {} };
        mockRes = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn(),
        };
        mockNext = jest.fn();
    });
 
     describe("createLoan", () => {
        it("should handle successful creation", async () => {
            await loanController.createLoan(
                mockReq as Request,
                mockRes as Response,
                mockNext
            );
     expect(mockRes.status).toHaveBeenCalledWith(HTTP_STATUS.CREATED);
            expect(mockRes.json).toHaveBeenCalledWith({
                success: true,
                message: "loan application created successfully.",
                data: {
                    id: '3',
                    name: 'jass',
                    amount: 20000,
                    applicationStatus: 'pending',
                },
            });
        });
    });
 
     describe("getAllLoans", () => {
        it("should handle successful operation", async () => {
            await loanController.getAllLoans(
                mockReq as Request,
                mockRes as Response,
                mockNext
            );
 
            expect(mockRes.status).toHaveBeenCalledWith(HTTP_STATUS.OK);
            expect(mockRes.json).toHaveBeenCalledWith({
                success: true,
                message: "Loan Applications retrieved successfully.",
                data:[{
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
        });
    });
 
    describe("reviewLoan", () => {
        it("should handle successful review", async () => {
            mockReq.params = { id: "1" };
 
            await loanController.reviewLoan(
                mockReq as Request,
                mockRes as Response,
                mockNext
            );
 
            expect(mockRes.status).toHaveBeenCalledWith(HTTP_STATUS.OK);
            expect(mockRes.json).toHaveBeenCalledWith({
                success: true,
                message: "loan application reviewed successfully.",
                    data: {
                    id: '1',
                    status: 'pending',
                    verification: 'verfied',
                },
            });
        });
    });
 
    describe("approveLoan", () => {
        it("should handle successful approval", async () => {
            mockReq.params = { id: "1" };
 
            await loanController.approveLoan(
                mockReq as Request,
                mockRes as Response,
                mockNext
            );
 
            expect(mockRes.status).toHaveBeenCalledWith(HTTP_STATUS.OK);
            expect(mockRes.json).toHaveBeenCalledWith({
                success: true,
                message: "loan application approved successfully",
                data: {
                    id: '1',
                    status: 'approved',
                    verificifation: 'everything is good to approve loan',
                },
            });
        });
    });
});