import { Router } from 'express';
import MenuItem from '../models/MenuItem.js';
const router = Router();
router.post('/', async (req,res)=>{ const m = await MenuItem.create(req.body); res.status(201).json(m); });
router.get('/', async (req,res)=>{ const list = await MenuItem.find(); res.json(list); });
router.patch('/:id', async (req,res)=>{ const m = await MenuItem.findByIdAndUpdate(req.params.id, req.body, { new:true }); res.json(m); });
router.delete('/:id', async (req,res)=>{ await MenuItem.findByIdAndDelete(req.params.id); res.json({ message:'Deleted' }); });
export default router;
