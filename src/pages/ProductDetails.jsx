import { useParams } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { Button } from '../components/common/Button';
import { Star, Truck, Shield, Share2 } from 'lucide-react';

export const ProductDetails = () => {
    const { id } = useParams();
    const { products, addToCart } = useShop();
    const product = products.find(p => p.id === parseInt(id));

    if (!product) return <div className="p-12 text-center">Product not found</div>;

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24">
                {/* Image */}
                <div className="bg-slate-50 rounded-3xl p-8 flex items-center justify-center relative group overflow-hidden">
                    <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-auto object-contain max-h-[500px] hover:scale-105 transition-transform duration-500"
                    />
                </div>

                {/* Info */}
                <div className="space-y-8">
                    <div>
                        <div className="flex items-center space-x-2 mb-4">
                            <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-bold uppercase rounded-full tracking-wider">
                                {product.category}
                            </span>
                            <div className="flex items-center text-yellow-500 text-sm">
                                <Star className="w-4 h-4 fill-current" />
                                <span className="ml-1 font-medium">{product.rating}</span>
                            </div>
                        </div>

                        <h1 className="text-4xl font-bold text-slate-900 mb-4">{product.name}</h1>
                        <p className="text-slate-600 text-lg leading-relaxed">
                            {product.description} Experience the next level of technology with premium build quality and exceptional performance.
                        </p>
                    </div>

                    <div className="flex items-end space-x-4">
                        <span className="text-4xl font-bold text-slate-900 block">₹{product.price.toLocaleString('en-IN')}</span>
                        <span className="text-lg text-slate-400 line-through mb-1">₹{(product.price * 1.2).toLocaleString('en-IN')}</span>
                    </div>
                    <div className="flex space-x-4 pt-4">
                        <Button size="lg" className="flex-1" onClick={() => addToCart(product)}>Add to Cart</Button>
                        <Button variant="secondary" size="lg" className="px-4">
                            <Share2 className="w-5 h-5" />
                        </Button>
                    </div>

                    <div className="grid grid-cols-2 gap-4 pt-8 border-t border-slate-100">
                        <div className="flex items-start space-x-3">
                            <Truck className="w-6 h-6 text-primary shrink-0" />
                            <div>
                                <h4 className="font-bold text-slate-900">Free Delivery</h4>
                                <p className="text-sm text-slate-500">2-3 business days</p>
                            </div>
                        </div>
                        <div className="flex items-start space-x-3">
                            <Shield className="w-6 h-6 text-primary shrink-0" />
                            <div>
                                <h4 className="font-bold text-slate-900">Warranty</h4>
                                <p className="text-sm text-slate-500">1 year coverage</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
