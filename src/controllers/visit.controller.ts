import { Request, Response } from 'express';
import * as visitService from '../services/visit.service';
import * as emailService from '../services/email.service';
import { UserRole } from '@prisma/client';
import prisma from '../lib/prisma';

// Extend Request definition to include user
interface AuthRequest extends Request {
    user?: any; // Define generated user type properly if available
}

export const createVisitRequest = async (req: AuthRequest, res: Response) => {
    try {
        const userId = req.user?.id || 1;
        const visit = await visitService.createVisitRequest(req.body, userId);

        // Fetch HoD for the department and Director
        const approvers = await prisma.user.findMany({
            where: {
                OR: [
                    { role: 'HOD', department: visit.department },
                    { role: 'DIRECTOR' }
                ]
            }
        });

        // Trigger emails
        for (const approver of approvers) {
            await emailService.sendApprovalRequestEmail(visit, approver);
        }

        res.status(201).json(visit);
    } catch (error: any) {
        // Log error to file
        const fs = require('fs');
        const path = require('path');
        const logPath = path.join(__dirname, '../../error.log');
        const logMessage = `${new Date().toISOString()} - Error creating visit request: ${error.message}\nStack: ${error.stack}\n\n`;
        fs.appendFileSync(logPath, logMessage);

        console.error('Error creating visit request:', error);
        res.status(500).json({ error: 'Failed to create visit request', details: error.message });
    }
};

export const getVisitRequests = async (req: Request, res: Response) => {
    try {
        // Implement filters based on roles if needed
        const visits = await visitService.getVisitRequests();
        res.status(200).json(visits);
    } catch (error: any) {
        console.error('Error fetching visits:', error);
        res.status(500).json({ error: 'Failed to fetch visits', details: error.message });
    }
};

export const getVisitRequestById = async (req: Request, res: Response) => {
    try {
        const id = parseInt(req.params.id as string);
        const visit = await visitService.getVisitRequestById(id);
        if (!visit) {
            return res.status(404).json({ error: 'Visit not found' });
        }
        res.status(200).json(visit);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch visit' });
    }
};

export const approveVisit = async (req: AuthRequest, res: Response) => {
    try {
        const id = parseInt(req.params.id as string);
        const { decision, remarks, approverRole } = req.body;
        const userId = req.user?.id || 1; // Fallback
        const userRole = approverRole || req.user?.role || 'HOD'; // Use role from body or auth

        const approval = await visitService.addApproval(id, userId, userRole, decision, remarks);

        // If newly approved by Director, send email
        const visit = await visitService.getVisitRequestById(id);
        if (visit?.status === 'DIRECTOR_APPROVED') {
            await emailService.sendPermissionLetter(visit);
        }

        res.status(200).json(approval);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to approve visit' });
    }
};

export const deleteVisitRequest = async (req: Request, res: Response) => {
    try {
        const id = parseInt(req.params.id as string);
        await visitService.deleteVisitRequest(id);
        res.status(204).send();
    } catch (error) {
        res.status(500).json({ error: 'Failed to delete visit' });
    }
};
