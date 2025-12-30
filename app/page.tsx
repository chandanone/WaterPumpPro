import Link from 'next/link';
import { ArrowRight, Zap, Shield, Truck, Award } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-primary-600 text-white">
        <nav className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Zap className="w-8 h-8" />
              <span className="text-2xl font-bold">WaterPump Pro</span>
            </div>
            <div className="hidden md:flex items-center space-x-6">
              <Link href="/products" className="hover:text-primary-200">
                Products
              </Link>
              <Link href="/products?type=b2b" className="hover:text-primary-200">
                B2B Solutions
              </Link>
              <Link href="/about" className="hover:text-primary-200">
                About
              </Link>
              <Link href="/contact" className="hover:text-primary-200">
                Contact
              </Link>
            </div>
            <div className="flex items-center space-x-4">
              <Link
                href="/login"
                className="px-4 py-2 rounded-lg hover:bg-primary-700 transition"
              >
                Login
              </Link>
              <Link
                href="/register"
                className="px-4 py-2 bg-white text-primary-600 rounded-lg hover:bg-gray-100 transition font-semibold"
              >
                Sign Up
              </Link>
            </div>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <h1 className="text-5xl font-bold mb-6">
              Professional Electric Water Pumps for Every Need
            </h1>
            <p className="text-xl mb-8 text-primary-100">
              Industry-leading water pump solutions for businesses and homeowners. 
              Reliable, efficient, and built to last.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/products"
                className="px-8 py-4 bg-white text-primary-600 rounded-lg hover:bg-gray-100 transition font-semibold text-lg flex items-center"
              >
                Shop Now
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
              <Link
                href="/register?type=b2b"
                className="px-8 py-4 bg-primary-700 text-white rounded-lg hover:bg-primary-800 transition font-semibold text-lg border-2 border-white"
              >
                B2B Portal
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 text-primary-600 rounded-full mb-4">
                <Zap className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold mb-2">High Efficiency</h3>
              <p className="text-gray-600">
                Energy-efficient pumps that reduce operational costs
              </p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 text-primary-600 rounded-full mb-4">
                <Shield className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Warranty Coverage</h3>
              <p className="text-gray-600">
                Comprehensive warranty on all products
              </p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 text-primary-600 rounded-full mb-4">
                <Truck className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Fast Delivery</h3>
              <p className="text-gray-600">
                Quick shipping to keep your projects on track
              </p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 text-primary-600 rounded-full mb-4">
                <Award className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Certified Quality</h3>
              <p className="text-gray-600">
                All products meet international standards
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">
            Browse by Category
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Link
              href="/products?category=submersible"
              className="group relative overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition"
            >
              <div className="aspect-[4/3] bg-gradient-to-br from-blue-400 to-blue-600">
                <div className="absolute inset-0 flex items-center justify-center">
                  <h3 className="text-3xl font-bold text-white">
                    Submersible Pumps
                  </h3>
                </div>
              </div>
            </Link>
            <Link
              href="/products?category=surface"
              className="group relative overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition"
            >
              <div className="aspect-[4/3] bg-gradient-to-br from-green-400 to-green-600">
                <div className="absolute inset-0 flex items-center justify-center">
                  <h3 className="text-3xl font-bold text-white">
                    Surface Pumps
                  </h3>
                </div>
              </div>
            </Link>
            <Link
              href="/products?category=industrial"
              className="group relative overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition"
            >
              <div className="aspect-[4/3] bg-gradient-to-br from-orange-400 to-orange-600">
                <div className="absolute inset-0 flex items-center justify-center">
                  <h3 className="text-3xl font-bold text-white">
                    Industrial Pumps
                  </h3>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* B2B Section */}
      <section className="py-16 bg-gray-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">
            Looking for B2B Solutions?
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Get volume discounts, custom quotes, and dedicated account management 
            for your business needs.
          </p>
          <Link
            href="/register?type=b2b"
            className="inline-flex items-center px-8 py-4 bg-primary-600 hover:bg-primary-700 rounded-lg font-semibold text-lg transition"
          >
            Register for B2B Account
            <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-gray-300 py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Zap className="w-6 h-6 text-primary-400" />
                <span className="text-xl font-bold text-white">WaterPump Pro</span>
              </div>
              <p className="text-sm">
                Your trusted partner for electric water pump solutions.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Products</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/products?category=submersible" className="hover:text-white">Submersible Pumps</Link></li>
                <li><Link href="/products?category=surface" className="hover:text-white">Surface Pumps</Link></li>
                <li><Link href="/products?category=industrial" className="hover:text-white">Industrial Pumps</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Company</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/about" className="hover:text-white">About Us</Link></li>
                <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
                <li><Link href="/careers" className="hover:text-white">Careers</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Support</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/faq" className="hover:text-white">FAQ</Link></li>
                <li><Link href="/shipping" className="hover:text-white">Shipping Info</Link></li>
                <li><Link href="/returns" className="hover:text-white">Returns</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-700 mt-8 pt-8 text-center text-sm">
            <p>&copy; 2024 WaterPump Pro. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
