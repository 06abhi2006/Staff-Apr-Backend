import { Router } from 'express';
import * as resourceController from '../controllers/resource.controller';

const router = Router();

router.get('/rooms', resourceController.getAllRooms);
router.post('/rooms/allocate', resourceController.allocateRoom);
router.get('/meals', resourceController.getAllMealRequests);
router.put('/meals/:id', resourceController.updateMealStatus);

export default router;
