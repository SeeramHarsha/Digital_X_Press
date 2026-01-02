import { Hero } from '../components/home/Hero';
import { ProductCard } from '../components/product/ProductCard';
import { Button } from '../components/common/Button';
import { Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { ArrowLeft, ArrowRight, Truck, Shield, Clock, Smartphone, Laptop, Headphones, Watch } from 'lucide-react';

const FeatureItem = ({ icon: Icon, title, description }) => (
    <div className="flex items-start space-x-4 p-6 rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
        <div className="p-3 bg-primary/10 rounded-xl text-primary">
            <Icon className="w-6 h-6" />
        </div>
        <div>
            <h3 className="font-bold text-slate-900 mb-1">{title}</h3>
            <p className="text-sm text-slate-500">{description}</p>
        </div>
    </div>
);

const CategoryCard = ({ icon: Icon, name, count }) => (
    <div className="group cursor-pointer flex flex-col items-center p-6 bg-slate-50 rounded-2xl border border-transparent hover:border-primary/20 hover:bg-white hover:shadow-xl transition-all duration-300">
        <div className="w-16 h-16 bg-white rounded-full shadow-sm flex items-center justify-center mb-4 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
            <Icon className="w-8 h-8 text-slate-600 group-hover:text-white transition-colors" />
        </div>
        <h3 className="font-bold text-slate-900 mb-1">{name}</h3>
        <p className="text-sm text-slate-500">{count} Products</p>
    </div>
);

export const Home = () => {
    const { products } = useShop();
    // Get featured products (e.g., first 4)
    const featuredProducts = products.slice(0, 4);

    return (
        <div className="space-y-16 pb-16">
            <Hero />

            {/* Features/Policies */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <FeatureItem icon={Truck} title="Free Express Shipping" description="On all orders over $500" />
                    <FeatureItem icon={Shield} title="Official Warranty" description="1 year brand warranty" />
                    <FeatureItem icon={Clock} title="24/7 Support" description="Expert technical assistance" />
                </div>
            </section>

            {/* Categories */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-slate-900 mb-4">Shop by Category</h2>
                    <p className="text-slate-600">Explore our wide range of premium electronics.</p>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    <CategoryCard icon={Smartphone} name="Mobiles" count="12" />
                    <CategoryCard icon={Laptop} name="Laptops" count="8" />
                    <CategoryCard icon={Headphones} name="Audio" count="15" />
                    <CategoryCard icon={Watch} name="Wearables" count="6" />
                </div>
            </section>

            {/* Featured Products */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" id="Featured">
                <div className="flex items-center justify-between mb-12">
                    <div>
                        <h2 className="text-3xl font-bold text-slate-900 mb-2">Trending Now</h2>
                        <p className="text-slate-600">The hottest tech of the season.</p>
                    </div>
                    <Link to="/shop">
                        <Button variant="ghost" className="hidden sm:inline-flex">
                            View All <ArrowRight className="ml-2 w-4 h-4" />
                        </Button>
                    </Link>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {featuredProducts.map(product => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>

                <div className="mt-12 text-center sm:hidden">
                    <Link to="/shop">
                        <Button variant="secondary" className="w-full">View All Products</Button>
                    </Link>
                </div>
            </section>

            {/* Promo Banner */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="relative rounded-3xl overflow-hidden bg-slate-900 text-white p-8 md:p-16 text-center">
                    <div className="relative z-10 max-w-2xl mx-auto space-y-6">
                        <h2 className="text-3xl md:text-5xl font-bold tracking-tight">Upgrade Your Setup</h2>
                        <p className="text-slate-300 text-lg">
                            Get up to 20% off on all accessories this week. Don't miss out on the best deals.
                        </p>
                        <Button size="lg" className="bg-white text-slate-900 hover:bg-slate-100">
                            Explore Accessories
                        </Button>
                    </div>
                    {/* Decorative Gradients */}
                    <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-primary/20 to-purple-600/20" />
                    <div className="absolute -top-1/2 -left-1/2 w-full h-full bg-primary/30 blur-[100px] rounded-full" />
                </div>
            </section>
        </div>
    );
};
