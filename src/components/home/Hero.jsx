import { ArrowRight } from 'lucide-react';
import { Button } from '../common/Button';
import { Link } from 'react-router-dom';

export const Hero = () => {
    return (
        <section className="relative overflow-hidden bg-slate-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
                <div className="flex flex-col md:flex-row items-center justify-between gap-12">

                    <div className="flex-1 max-w-2xl space-y-8 z-10">
                        <div className="inline-flex items-center space-x-2 bg-white px-4 py-2 rounded-full shadow-sm border border-slate-200">
                            <span className="relative flex h-3 w-3">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-3 w-3 bg-primary"></span>
                            </span>
                            <span className="text-sm font-medium text-slate-900">New Google Pixel 9 Series Available</span>
                        </div>

                        <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold text-slate-900 tracking-tight leading-[1.1]">
                            Next Gen Tech, <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-600">
                                Redefined.
                            </span>
                        </h1>

                        <p className="text-base sm:text-lg md:text-xl text-slate-600 leading-relaxed max-w-lg">
                            Experience the future with our curated collection of premium gadgets.
                            Mobiles, Audio, Wearables - tailored for the tech elite.
                        </p>

                        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                            <Link to="/shop">
                                <Button size="lg" className="group">
                                    Shop Now
                                    <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                </Button>
                            </Link>
                            <Button variant="secondary" size="lg">View Collections</Button>
                        </div>

                        <div className="pt-8 grid grid-cols-3 gap-8">
                            <div>
                                <p className="text-3xl font-bold text-slate-900">2k+</p>
                                <p className="text-sm text-slate-600">Premium Products</p>
                            </div>
                            <div>
                                <p className="text-3xl font-bold text-slate-900">50k+</p>
                                <p className="text-sm text-slate-600">Happy Customers</p>
                            </div>
                            <div>
                                <p className="text-3xl font-bold text-slate-900">24/7</p>
                                <p className="text-sm text-slate-600">Expert Support</p>
                            </div>
                        </div>
                    </div>

                    <div className="flex-1 relative w-full max-w-lg md:max-w-xl lg:max-w-2xl">
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] bg-gradient-to-tr from-primary/10 to-purple-500/10 rounded-full blur-3xl -z-10" />
                        <img
                            src="/images/hero.png"
                            alt="Premium Gadgets"
                            className="relative w-full rounded-3xl shadow-2xl skew-y-3 hover:skew-y-0 transition-transform duration-700 ease-out border border-white/20"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};
