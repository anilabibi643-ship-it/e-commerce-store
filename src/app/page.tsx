"use client";

import React from "react";

export default function Page() {
  const products = [
    { id: 1, name: "Wireless Headphones", price: "$79" },
    { id: 2, name: "Smart Watch", price: "$120" },
    { id: 3, name: "Gaming Mouse", price: "$40" },
    { id: 4, name: "Travel Backpack", price: "$65" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-blue-100 text-gray-900">
      {/* Header */}
      <header className="bg-white shadow sticky top-0 z-40">
        <div className="max-w-5xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-extrabold text-blue-600">ShopEase</h1>
          <nav className="space-x-4 text-gray-600">
            <a href="#home" className="hover:text-blue-600">Home</a>
            <a href="#products" className="hover:text-blue-600">Products</a>
            <a href="#contact" className="hover:text-blue-600">Contact</a>
          </nav>
        </div>
      </header>

      {/* Home */}
      <section id="home" className="h-[40vh] flex flex-col items-center justify-center text-center">
        <h2 className="text-3xl font-extrabold text-blue-700">Welcome to ShopEase</h2>
        <p className="mt-2 text-gray-700 max-w-xl">
          Your one-stop store for quality electronics, accessories, and more.
        </p>
      </section>

      {/* Products */}
      <section id="products" className="max-w-5xl mx-auto px-6 py-10">
        <h3 className="text-2xl font-extrabold text-center text-blue-600 mb-6">Our Products</h3>
        <div className="grid md:grid-cols-2 gap-6">
          {products.map((p) => (
            <div key={p.id} className="bg-white p-5 rounded-xl shadow flex justify-between">
              <span className="font-semibold">{p.name}</span>
              <span className="text-blue-600 font-bold">{p.price}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="max-w-3xl mx-auto px-6 py-10">
        <h3 className="text-2xl font-extrabold text-center text-blue-600 mb-6">Contact Us</h3>
        <p className="text-center text-gray-700">
          📧 support@shopease.com | 📞 +92 300 1234567
        </p>
      </section>

      {/* Footer */}
      <footer className="bg-white py-4 text-center text-sm text-gray-600">
        © {new Date().getFullYear()} ShopEase. All Rights Reserved.
      </footer>

      {/* Floating Icons */}
      <div className="fixed bottom-6 right-6 flex flex-col gap-3">
        <a href="#contact" className="bg-blue-600 text-white p-3 rounded-full shadow hover:bg-blue-700">✉</a>
        <a href="tel:+923001234567" className="bg-green-500 text-white p-3 rounded-full shadow hover:bg-green-600">☎</a>
      </div>
    </div>
  );
}
