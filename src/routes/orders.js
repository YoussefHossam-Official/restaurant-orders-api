import { Router } from 'express';
import Order from '../models/Order.js';
import MenuItem from '../models/MenuItem.js';
const router = Router();
router.post('/', async (req,res)=>{
  const { customer, items } = req.body; // items: [{ itemId, qty }]
  const detailed = await Promise.all(items.map(async it => { const menu = await MenuItem.findById(it.itemId); return { item: menu._id, qty: it.qty, price: menu.price }; }));
  const total = detailed.reduce((s,i)=>s + i.price * i.qty, 0);
  const order = await Order.create({ customer, items: detailed, total });
  res.status(201).json(order);
});
router.get('/', async (req,res)=>{ const list = await Order.find().populate('items.item'); res.json(list); });
router.patch('/:id/status', async (req,res)=>{ const o = await Order.findById(req.params.id); o.status = req.body.status || o.status; await o.save(); res.json(o); });
export default router;
