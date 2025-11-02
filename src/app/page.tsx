"use client";

import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart, Shield, Truck, Award, Clock } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-primary/10 via-background to-accent/10 py-20 md:py-32 overflow-hidden">
          <div className="absolute inset-0 bg-grid-slate-900/[0.04] bg-[size:40px_40px]" />
          <div className="container mx-auto px-4 relative">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <Badge className="w-fit bg-gradient-to-r from-primary to-accent text-white border-0 shadow-lg" variant="secondary">
                  Safety First, Always
                </Badge>
                <h1 className="text-4xl md:text-6xl font-bold leading-tight bg-gradient-to-br from-foreground via-foreground to-primary/80 bg-clip-text text-transparent">
                  Professional Safety Equipment for Everyone
                </h1>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Trinova Innovation provides premium safety products designed to protect you and your loved ones in any situation. Quality you can trust, safety you can rely on.
                </p>
                <div className="flex flex-wrap gap-4">
                  <Link href="/products">
                    <Button size="lg" className="gap-2 bg-gradient-to-r from-primary to-accent hover:opacity-90 shadow-lg shadow-primary/25">
                      <ShoppingCart className="h-5 w-5" />
                      Shop Now
                    </Button>
                  </Link>
                  <Link href="/about">
                    <Button size="lg" variant="outline" className="border-2 hover:bg-primary/5">
                      Learn More
                    </Button>
                  </Link>
                </div>
              </div>
              <div className="relative h-[400px] md:h-[500px] rounded-2xl shadow-2xl overflow-hidden ring-1 ring-primary/20">
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-accent/20 mix-blend-multiply" />
                <Image
                  src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/project-uploads/3291d544-f229-4b73-a3d4-7693893af0fe/generated_images/professional-modern-safety-equipment-dis-7b49304e-20251030103429.jpg"
                  alt="Professional Safety Equipment Collection"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 border-y bg-gradient-to-b from-muted/30 to-background">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-4 gap-8">
              <div className="flex flex-col items-center text-center space-y-3 p-6 rounded-xl hover:bg-primary/5 transition-colors group">
                <div className="p-3 rounded-xl bg-gradient-to-br from-primary/10 to-primary/5 group-hover:from-primary/20 group-hover:to-primary/10 transition-colors">
                  <Shield className="h-10 w-10 text-primary" />
                </div>
                <h3 className="font-semibold text-lg">Certified Safety</h3>
                <p className="text-sm text-muted-foreground">All products meet industry standards</p>
              </div>
              <div className="flex flex-col items-center text-center space-y-3 p-6 rounded-xl hover:bg-accent/5 transition-colors group">
                <div className="p-3 rounded-xl bg-gradient-to-br from-accent/10 to-accent/5 group-hover:from-accent/20 group-hover:to-accent/10 transition-colors">
                  <Truck className="h-10 w-10 text-accent" />
                </div>
                <h3 className="font-semibold text-lg">Fast Delivery</h3>
                <p className="text-sm text-muted-foreground">Quick shipping on all orders</p>
              </div>
              <div className="flex flex-col items-center text-center space-y-3 p-6 rounded-xl hover:bg-primary/5 transition-colors group">
                <div className="p-3 rounded-xl bg-gradient-to-br from-primary/10 to-primary/5 group-hover:from-primary/20 group-hover:to-primary/10 transition-colors">
                  <Award className="h-10 w-10 text-primary" />
                </div>
                <h3 className="font-semibold text-lg">Premium Quality</h3>
                <p className="text-sm text-muted-foreground">Top-rated safety equipment</p>
              </div>
              <div className="flex flex-col items-center text-center space-y-3 p-6 rounded-xl hover:bg-accent/5 transition-colors group">
                <div className="p-3 rounded-xl bg-gradient-to-br from-accent/10 to-accent/5 group-hover:from-accent/20 group-hover:to-accent/10 transition-colors">
                  <Clock className="h-10 w-10 text-accent" />
                </div>
                <h3 className="font-semibold text-lg">24/7 Support</h3>
                <p className="text-sm text-muted-foreground">Expert assistance anytime</p>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Products */}
        <section className="py-16 bg-gradient-to-b from-background to-muted/20">
          <div className="container mx-auto px-4">
            <div className="text-center space-y-4 mb-12">
              <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-foreground to-primary/80 bg-clip-text text-transparent">Featured Products</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Discover our most popular safety equipment trusted by customers worldwide
              </p>
            </div>

            <div className="text-center py-20">
              <h3 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent animate-pulse">
                COMING SOON!!
              </h3>
            </div>

            <div className="text-center mt-12">
              <Link href="/products">
                <Button size="lg" variant="outline" className="border-2 hover:bg-primary/5">
                  View All Products
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-br from-primary via-primary to-accent text-primary-foreground relative overflow-hidden">
          <div className="absolute inset-0 bg-grid-white/[0.05] bg-[size:40px_40px]" />
          <div className="container mx-auto px-4 text-center space-y-6 relative">
            <h2 className="text-3xl md:text-4xl font-bold">
              Ready to Upgrade Your Safety Equipment?
            </h2>
            <p className="text-lg opacity-90 max-w-2xl mx-auto">
              Join thousands of satisfied customers who trust Trinova Innovation for their safety needs
            </p>
            <Link href="/products">
              <Button size="lg" variant="secondary" className="gap-2 shadow-xl hover:scale-105 transition-transform">
                Start Shopping
              </Button>
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}