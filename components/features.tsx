'use client';

import { Zap, Shield, Truck, Headphones, RefreshCw, Star } from 'lucide-react';

const features = [
  {
    icon: Zap,
    title: 'Real-time Updates',
    description: 'Live inventory tracking and instant notifications keep you informed of stock changes and order updates.',
  },
  {
    icon: Shield,
    title: 'Secure Payments',
    description: 'Enterprise-grade security with encrypted transactions and fraud protection for peace of mind.',
  },
  {
    icon: Truck,
    title: 'Fast Shipping',
    description: 'Express delivery options with real-time tracking and delivery notifications.',
  },
  {
    icon: Headphones,
    title: '24/7 Support',
    description: 'Round-the-clock customer service with live chat and instant response times.',
  },
  {
    icon: RefreshCw,
    title: 'Easy Returns',
    description: 'Hassle-free return process with instant refunds and free return shipping.',
  },
  {
    icon: Star,
    title: 'Premium Quality',
    description: 'Curated selection of high-quality products from verified sellers and trusted brands.',
  },
];

export function Features() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
            Why Choose NextMerce?
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Experience the future of online shopping with our cutting-edge features and seamless user experience
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group p-8 rounded-2xl bg-gradient-to-br from-slate-50 to-white border border-slate-200 hover:shadow-lg hover:shadow-blue-100 transition-all duration-300"
            >
              <div className="mb-6">
                <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center group-hover:bg-blue-700 transition-colors">
                  <feature.icon className="h-6 w-6 text-white" />
                </div>
              </div>
              
              <h3 className="text-xl font-semibold text-slate-900 mb-3">
                {feature.title}
              </h3>
              
              <p className="text-slate-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-8 p-8 bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600">99.9%</div>
              <div className="text-slate-600">Uptime</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600">&lt;100ms</div>
              <div className="text-slate-600">Response Time</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600">10M+</div>
              <div className="text-slate-600">Transactions</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}