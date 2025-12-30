"use client";

import Link from "next/link";
import Image from "next/image";
import { ShoppingCart, Star } from "lucide-react";
import { Product } from "@/types";
import { formatCurrency } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface ProductCardProps {
  product: Product;
  userRole?: "B2B" | "B2C";
  onAddToCart?: (product: Product) => void;
}

interface Filters {
  search: string;
}

export default function ProductCard({
  product,
  userRole,
  onAddToCart,
}: ProductCardProps) {
  const price =
    userRole === "B2B" && product.b2bPrice ? product.b2bPrice : product.price;
  const discount =
    userRole === "B2B" && product.b2bPrice && product.price > 0
      ? Math.round(((product.price - product.b2bPrice) / product.price) * 100)
      : 0;

  return (
    <div className="bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-lg transition group">
      <Link href={`/products/${product.id}`}>
        <div className="relative aspect-square bg-gray-100">
          {product.images?.[0] ? (
            <Image
              src={product.images[0]}
              alt={product.name}
              fill
              className="object-cover group-hover:scale-105 transition"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-400">
              No Image
            </div>
          )}
          {discount > 0 && (
            <div className="absolute top-2 right-2">
              <Badge variant="danger">-{discount}%</Badge>
            </div>
          )}
          {product.stock < 10 && product.stock > 0 && (
            <div className="absolute top-2 left-2">
              <Badge variant="warning">Low Stock</Badge>
            </div>
          )}
          {product.stock === 0 && (
            <div className="absolute top-2 left-2">
              <Badge variant="danger">Out of Stock</Badge>
            </div>
          )}
        </div>
      </Link>

      <div className="p-4">
        <Link href={`/products/${product.id}`}>
          <p className="text-xs text-gray-500 mb-1">{product.brand}</p>
          <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2 hover:text-primary-600 transition">
            {product.name}
          </h3>
        </Link>

        <div className="flex items-center mb-2">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${
                  i < 4 ? "text-yellow-400 fill-current" : "text-gray-300"
                }`}
              />
            ))}
          </div>
          <span className="text-xs text-gray-500 ml-2">(24 reviews)</span>
        </div>

        <div className="mb-3">
          {discount > 0 && (
            <p className="text-sm text-gray-500 line-through">
              {formatCurrency(product.price)}
            </p>
          )}
          <p className="text-xl font-bold text-primary-600">
            {formatCurrency(price)}
          </p>
          {userRole === "B2B" && (
            <p className="text-xs text-green-600 font-medium">
              B2B Price - Save {discount}%
            </p>
          )}
        </div>

        <div className="flex items-center justify-between">
          <p className="text-xs text-gray-500">
            Min Order: {product.minOrderQty} units
          </p>
          <p className="text-xs text-gray-500">Stock: {product.stock}</p>
        </div>

        <Button
          className="w-full mt-3"
          onClick={() => onAddToCart?.(product)}
          disabled={product.stock === 0}
        >
          <ShoppingCart className="w-4 h-4 mr-2" />
          Add to Cart
        </Button>
      </div>
    </div>
  );
}
