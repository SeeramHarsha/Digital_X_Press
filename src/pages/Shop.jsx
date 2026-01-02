import { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { ProductCard } from '../components/product/ProductCard';
import { Filter, SlidersHorizontal } from 'lucide-react';
import { Button } from '../components/common/Button';

export const Shop = () => {
    const { products } = useShop();
    const [selectedCategory, setSelectedCategory] = useState('All');

    const categories = ['All', 'Mobile', 'Laptop', 'Audio', 'Tablet', 'Wearable'];

    const filteredProducts = selectedCategory === 'All'
        ? products
        : products.filter(p => p.category === selectedCategory);

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900">All Products</h1>
                    <p className="text-slate-600 mt-1">Showing {filteredProducts.length} results</p>
                </div>

                <div className="flex flex-wrap gap-2">
                    {categories.map(cat => (
                        <button
                            key={cat}
                            onClick={() => setSelectedCategory(cat)}
                            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${selectedCategory === cat
                                    ? 'bg-slate-900 text-white shadow-md'
                                    : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {filteredProducts.map(product => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>

            {filteredProducts.length === 0 && (
                <div className="text-center py-24">
                    <h3 className="text-lg font-medium text-slate-900">No products found</h3>
                    <p className="text-slate-500">Try changing the category filter.</p>
                    <Button
                        variant="ghost"
                        className="mt-4"
                        onClick={() => setSelectedCategory('All')}
                    >
                        Clear Filters
                    </Button>
                </div>
            )}
        </div>
    );
};
