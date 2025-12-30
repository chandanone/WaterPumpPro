import { notFound } from "next/navigation";
import Image from "next/image";
import { Star, ShoppingCart, Truck, Shield, Award } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { prisma } from "@/lib/db";
import { formatCurrency } from "@/lib/utils";

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = await prisma.product.findUnique({
    where: { id },
  });

  if (!product) {
    notFound();
  }

  return (
    <>
      <Header />
      <main className="min-h-screen bg-white">
        <div className="container mx-auto px-4 py-8">
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* Images */}
            <div>
              <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden mb-4">
                {product.images[0] ? (
                  <Image
                    src={product.images[0]}
                    alt={product.name}
                    width={600}
                    height={600}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-400">
                    No Image
                  </div>
                )}
              </div>
              {product.images.length > 1 && (
                <div className="grid grid-cols-4 gap-2">
                  {product.images.slice(1, 5).map((image, idx) => (
                    <div
                      key={idx}
                      className="aspect-square bg-gray-100 rounded-lg overflow-hidden"
                    >
                      <Image
                        src={image}
                        alt={`${product.name} ${idx + 2}`}
                        width={150}
                        height={150}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Product Info */}
            <div>
              <p className="text-sm text-gray-500 mb-2">{product.brand}</p>
              <h1 className="text-3xl font-bold text-gray-900 mb-4">
                {product.name}
              </h1>

              <div className="flex items-center mb-4">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${
                        i < 4 ? "text-yellow-400 fill-current" : "text-gray-300"
                      }`}
                    />
                  ))}
                </div>
                <span className="ml-2 text-sm text-gray-600">(24 reviews)</span>
              </div>

              <div className="mb-6">
                <p className="text-3xl font-bold text-primary-600 mb-2">
                  {formatCurrency(product.price)}
                </p>
                {product.b2bPrice && (
                  <p className="text-sm text-green-600">
                    B2B Price: {formatCurrency(product.b2bPrice)} - Save{" "}
                    {Math.round(
                      ((product.price - product.b2bPrice) / product.price) * 100
                    )}
                    %
                  </p>
                )}
              </div>

              <div className="flex items-center space-x-4 mb-6">
                <Badge
                  variant={
                    product.stock > 10
                      ? "success"
                      : product.stock > 0
                      ? "warning"
                      : "danger"
                  }
                >
                  {product.stock > 10
                    ? "In Stock"
                    : product.stock > 0
                    ? "Low Stock"
                    : "Out of Stock"}
                </Badge>
                <p className="text-sm text-gray-600">SKU: {product.sku}</p>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Quantity (Min: {product.minOrderQty})
                </label>
                <div className="flex items-center space-x-4">
                  <input
                    type="number"
                    min={product.minOrderQty}
                    defaultValue={product.minOrderQty}
                    className="w-24 px-3 py-2 border border-gray-300 rounded-lg"
                  />
                  <Button className="flex-1">
                    <ShoppingCart className="w-5 h-5 mr-2" />
                    Add to Cart
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 mb-8">
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <Truck className="w-6 h-6 text-primary-600 mx-auto mb-2" />
                  <p className="text-xs font-medium">Free Shipping</p>
                  <p className="text-xs text-gray-500">Over $500</p>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <Shield className="w-6 h-6 text-primary-600 mx-auto mb-2" />
                  <p className="text-xs font-medium">2 Year Warranty</p>
                  <p className="text-xs text-gray-500">Full Coverage</p>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <Award className="w-6 h-6 text-primary-600 mx-auto mb-2" />
                  <p className="text-xs font-medium">Certified</p>
                  <p className="text-xs text-gray-500">ISO 9001</p>
                </div>
              </div>
            </div>
          </div>

          {/* Description & Specs */}
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Description
              </h2>
              <p className="text-gray-600 leading-relaxed">
                {product.description}
              </p>

              {product.features.length > 0 && (
                <div className="mt-6">
                  <h3 className="font-semibold text-gray-900 mb-3">
                    Key Features
                  </h3>
                  <ul className="space-y-2">
                    {product.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start">
                        <span className="text-primary-600 mr-2">•</span>
                        <span className="text-gray-600">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Specifications
              </h2>
              <div className="space-y-3">
                {Object.entries(
                  product.specifications as Record<string, any>
                ).map(([key, value]) => (
                  <div
                    key={key}
                    className="flex justify-between py-2 border-b border-gray-200"
                  >
                    <span className="font-medium text-gray-700">{key}</span>
                    <span className="text-gray-600">{value as string}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
