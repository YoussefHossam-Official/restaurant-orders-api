import mongoose from 'mongoose';
const orderItem = new mongoose.Schema({ item: { type: mongoose.Schema.Types.ObjectId, ref: 'MenuItem' }, qty: Number, price: Number }, { _id: false });
const orderSchema = new mongoose.Schema({ customer: String, items: [orderItem], total: Number, status: { type:String, enum:['pending','preparing','done'], default:'pending' } }, { timestamps: true });
export default mongoose.model('Order', orderSchema);
