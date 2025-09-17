'use client';

import { Header } from '@/components/header';
import { Hero } from '@/components/hero';
import { ProductGrid } from '@/components/product-grid';
import { Features } from '@/components/features';
import { Footer } from '@/components/footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50">
      <Header />
      <Hero />
      <ProductGrid />
      <Features />
      <Footer />
    </div>
  );
}