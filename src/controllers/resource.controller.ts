import { Request, Response } from 'express';
import * as resourceService from '../services/resource.service';
import { MealStatus } from '@prisma/client';

export const getAllRooms = async (req: Request, res: Response) => {
    try {
        const rooms = await resourceService.getAllRooms();
        res.status(200).json(rooms);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch rooms' });
    }
};

export const allocateRoom = async (req: Request, res: Response) => {
    try {
        const { requestId, roomId, checkIn, checkOut } = req.body;
        const allocation = await resourceService.allocateRoom(requestId, roomId, new Date(checkIn), new Date(checkOut));
        res.status(201).json(allocation);
    } catch (error: any) {
        res.status(400).json({ error: error.message || 'Failed to allocate room' });
    }
};

export const getAllMealRequests = async (req: Request, res: Response) => {
    try {
        const meals = await resourceService.getAllMealRequests();
        res.status(200).json(meals);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch meal requests' });
    }
};

export const updateMealStatus = async (req: Request, res: Response) => {
    try {
        const id = parseInt(req.params.id as string);
        const { status } = req.body;
        const updatedMeal = await resourceService.updateMealStatus(id, status as MealStatus);
        res.status(200).json(updatedMeal);
    } catch (error) {
        res.status(500).json({ error: 'Failed to update meal status' });
    }
};
