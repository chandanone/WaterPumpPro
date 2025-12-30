// "use client";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ProductFilter from "@/components/products/ProductFilter";
import ProductGrid from "@/components/products/ProductGrid";
import { prisma } from "@/lib/db";
import ProductsClient from "@/components/products/ProductsClient";

export default async function ProductsPage() {
  const products = await prisma.product.findMany({
    where: { isActive: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gray-50">
        <div className="bg-white border-b border-gray-200">
          <div className="container mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Electric Water Pumps
            </h1>
            <p className="text-gray-600">
              Browse our complete range of professional water pumps
            </p>
          </div>
        </div>

        <div className="container mx-auto px-4 py-8">
          <ProductsClient products={products} />

          <div className="mb-4 flex items-center justify-between">
            <p className="text-sm text-gray-600">
              Showing {products.length} products
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
