import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Clock } from "lucide-react";

export default function ProductsPage() {
  return (
    <>
      <Header />
      <main className="min-h-[calc(100vh-4rem)] flex items-center justify-center py-20 px-4">
        <div className="text-center space-y-6 max-w-2xl">
          <div className="flex justify-center">
            <div className="h-24 w-24 rounded-full bg-primary/10 flex items-center justify-center">
              <Clock className="h-12 w-12 text-primary" />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold">Coming Soon</h1>
          <p className="text-lg text-muted-foreground">
            We're working hard to bring you our complete catalog of premium safety equipment. 
            Our products page will be available soon with our full range of certified safety gear.
          </p>
          <div className="pt-4">
            <p className="text-sm text-muted-foreground">
              In the meantime, you can explore our featured products on the homepage or contact us for inquiries.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
