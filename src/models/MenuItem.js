import mongoose from 'mongoose';
const menuSchema = new mongoose.Schema({ name: String, price: Number, category: String, available: { type:Boolean, default:true } }, { timestamps: true });
export default mongoose.model('MenuItem', menuSchema);
