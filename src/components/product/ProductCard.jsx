import { Star, ShoppingCart } from 'lucide-react';
import { Button } from '../common/Button';
import { useShop } from '../../context/ShopContext';
import { Link } from 'react-router-dom';

export const ProductCard = ({ product }) => {
    const { addToCart } = useShop();

    return (
        <div className="group bg-white rounded-2xl shadow-sm border border-slate-100 hover:shadow-lg transition-all duration-300 overflow-hidden flex flex-col h-full">
            <div className="relative aspect-square overflow-hidden bg-slate-50">
                <Link to={`/product/${product.id}`}>
                    <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                </Link>
                <button
                    onClick={() => addToCart(product)}
                    className="absolute bottom-4 right-4 bg-white p-3 rounded-full shadow-md text-slate-900 translate-y-20 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-primary hover:text-white"
                >
                    <ShoppingCart className="w-5 h-5" />
                </button>
            </div>

            <div className="p-5 flex flex-col flex-1">
                <div className="text-xs font-semibold text-primary uppercase tracking-wider mb-2">
                    {product.category}
                </div>
                <Link to={`/product/${product.id}`} className="block">
                    <h3 className="text-lg font-bold text-slate-900 mb-1 group-hover:text-primary transition-colors line-clamp-1">
                        {product.name}
                    </h3>
                </Link>
                <div className="flex items-center space-x-1 mb-3">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm font-medium text-slate-700">{product.rating}</span>
                    <span className="text-sm text-slate-400">(120 reviews)</span>
                </div>

                <div className="mt-auto flex items-center justify-between pt-4 border-t border-slate-50">
                    <span className="text-xl font-bold text-slate-900">₹{product.price.toLocaleString('en-IN')}</span>
                    <Button variant="ghost" size="sm" onClick={() => addToCart(product)}>
                        Add to Cart
                    </Button>
                </div>
            </div>
        </div>
    );
};
