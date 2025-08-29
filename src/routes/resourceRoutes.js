import express from 'express';

import {
  createResource,
  getResources,
  getResourceById,
  updateResource,
  deleteResource
} from '../controllers/resourceController.js';

import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/', protect, createResource);
router.get('/',  getResources);
router.get('/:id',  getResourceById);
router.put('/:id', protect,updateResource);
router.delete('/:id', protect,deleteResource);

export default router;