import { Router } from 'express';
import * as visitController from '../controllers/visit.controller';

const router = Router();

// Middleware for auth would be applied here
router.post('/', visitController.createVisitRequest);
router.get('/', visitController.getVisitRequests);
router.get('/:id', visitController.getVisitRequestById);
router.post('/:id/approve', visitController.approveVisit); // Approval endpoint
router.delete('/:id', visitController.deleteVisitRequest);

export default router;
