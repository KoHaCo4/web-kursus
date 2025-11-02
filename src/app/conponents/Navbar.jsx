"use client";

import { useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const menu = [
    { name: "Home", href: "#home" },
    { name: "Tentang", href: "#about" },
    { name: "Program", href: "#programs" },
    { name: "Testimoni", href: "#testimoni" },
    { name: "Kontak", href: "#contact" },
  ];

  return (
    <nav className="bg-white shadow-md fixed w-full z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <div className="flex-shrink-0 text-red-600 font-bold text-2xl">
            LL
          </div>

          {/* Menu Desktop */}
          <div className="hidden md:flex space-x-8 items-center">
            {menu.map((item, index) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-gray-700 hover:text-primary opacity-0 animate-fadeLeft"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                {item.name}
              </Link>
            ))}
            <a
              href="https://wa.me/1234567890"
              target="_blank"
              className="ml-4 px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 opacity-0 animate-fadeLeft"
              style={{ animationDelay: `${menu.length * 150}ms` }}
            >
              Hubungi Kami
            </a>
          </div>

          {/* Hamburger Mobile */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700 focus:outline-none"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                {isOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden px-2 pt-2 pb-4 space-y-1 bg-white shadow-md">
          <Link href="#home" className="block text-gray-700 hover:text-primary">
            Home
          </Link>
          <Link
            href="#about"
            className="block text-gray-700 hover:text-primary"
          >
            Tentang
          </Link>
          <Link
            href="#programs"
            className="block text-gray-700 hover:text-primary"
          >
            Program
          </Link>
          <Link
            href="#testimoni"
            className="block text-gray-700 hover:text-primary"
          >
            Testimoni
          </Link>
          <Link
            href="#contact"
            className="block text-gray-700 hover:text-primary"
          >
            Kontak
          </Link>
          <a
            href="https://wa.me/1234567890"
            target="_blank"
            className="block mt-2 px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700"
          >
            Hubungi Kami
          </a>
        </div>
      )}
    </nav>
  );
}
