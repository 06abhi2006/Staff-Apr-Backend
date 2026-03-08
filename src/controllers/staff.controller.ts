import { Request, Response } from 'express';
import * as staffService from '../services/staff.service';

export const createStaff = async (req: Request, res: Response) => {
    try {
        const staff = await staffService.createStaff(req.body);
        res.status(201).json(staff);
    } catch (error) {
        res.status(500).json({ error: 'Failed to create staff' });
    }
};

export const getAllStaff = async (req: Request, res: Response) => {
    try {
        const staff = await staffService.getAllStaff();
        res.status(200).json(staff);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch staff' });
    }
};

export const getStaffById = async (req: Request, res: Response) => {
    try {
        const id = parseInt(req.params.id as string);
        const staff = await staffService.getStaffById(id);
        if (!staff) {
            return res.status(404).json({ error: 'Staff not found' });
        }
        res.status(200).json(staff);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch staff' });
    }
};

export const updateStaff = async (req: Request, res: Response) => {
    try {
        const id = parseInt(req.params.id as string);
        const staff = await staffService.updateStaff(id, req.body);
        res.status(200).json(staff);
    } catch (error) {
        res.status(500).json({ error: 'Failed to update staff' });
    }
};

export const deleteStaff = async (req: Request, res: Response) => {
    try {
        const id = parseInt(req.params.id as string);
        await staffService.deleteStaff(id);
        res.status(204).send();
    } catch (error) {
        res.status(500).json({ error: 'Failed to delete staff' });
    }
};
