
"use client";

import React from "react";
import Link from "next/link";
import {
  Mail,
  Phone,
  MapPin,
  Heart,
  Pill,
  ArrowRight
} from "lucide-react";
import { FaSquareFacebook } from "react-icons/fa6";
import { FaInstagram, FaTwitter } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-[#252525] text-white">

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 py-14">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          <div>
            <Link href="/" className="flex items-center gap-2 mb-5">
              <div className="w-11 h-11 bg-[#FFD43B] rounded-xl flex items-center justify-center">
                <Pill size={25} className="text-[#252525]" />
              </div>
              <span className="text-2xl font-bold text-white">
                Pharma<span className="text-[#FFD43B]">Med</span>
              </span>
            </Link>

            <p className="text-gray-400 text-sm leading-7">
              Your trusted healthcare partner. Get medicines delivered
              to your doorstep with convenience, care and reliability.
            </p>

            <div className="flex items-center gap-4 mt-6">
              <Link
                href="#"
                aria-label="Facebook"
                className="w-10 h-10 rounded-full bg-[#383838] flex items-center justify-center hover:bg-[#FFD43B] hover:text-[#252525] transition-all duration-300"
              >
                <FaSquareFacebook size={18} />
              </Link>

              <Link
                href="#"
                aria-label="Instagram"
                className="w-10 h-10 rounded-full bg-[#383838] flex items-center justify-center hover:bg-[#FFD43B] hover:text-[#252525] transition-all duration-300"
              >
                <FaInstagram size={18} />
              </Link>

              <Link
                href="#"
                aria-label="Twitter"
                className="w-10 h-10 rounded-full bg-[#383838] flex items-center justify-center hover:bg-[#FFD43B] hover:text-[#252525] transition-all duration-300"
              >
                <FaTwitter size={18} />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6 text-[#FFD43B]">
              Quick Links
            </h3>

            <ul className="space-y-4 text-sm text-gray-400">
              <li>
                <Link href="/" className="hover:text-[#FFD43B] transition">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/medicines" className="hover:text-[#FFD43B] transition">
                  Medicines
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#FFD43B] transition">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#FFD43B] transition">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/orders" className="hover:text-[#FFD43B] transition">
                  My Orders
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-6 text-[#FFD43B]">
              Our Services
            </h3>

            <ul className="space-y-4 text-sm text-gray-400">
              <li>
                <Link href="/medicines" className="hover:text-[#FFD43B] transition">
                  Online Medicine Store
                </Link>
              </li>
              <li>
                <Link href="/medicine-recommendation" className="hover:text-[#FFD43B] transition">
                  AI Medicine Assistant
                </Link>
              </li>
              <li>
                <Link href="/orders" className="hover:text-[#FFD43B] transition">
                  Order Tracking
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#FFD43B] transition">
                  Customer Support
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-6 text-[#FFD43B]">
              Contact Us
            </h3>

            <div className="space-y-5 text-sm text-gray-400">

              <div className="flex items-start gap-3">
                <MapPin size={19} className="text-[#FFD43B] shrink-0 mt-1" />
                <p>
                  Hyderabad, Telangana, India
                </p>
              </div>

              <div className="flex items-center gap-3">
                <Phone size={19} className="text-[#FFD43B] shrink-0" />
                <p>Contact support through our website</p>
              </div>

              <div className="flex items-center gap-3">
                <Mail size={19} className="text-[#FFD43B] shrink-0" />
                <p>support@pharmamed.com</p>
              </div>

            </div>

            <Link
              href="/contact"
              className="inline-flex items-center gap-2 mt-6 text-sm font-semibold text-[#FFD43B] hover:text-white transition"
            >
              Get in Touch
              <ArrowRight size={16} />
            </Link>
          </div>

        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-[#414141]">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4">

          <p className="text-sm text-gray-400 text-center">
            © {new Date().getFullYear()} PharmaMed. All rights reserved.
          </p>

          <div className="flex items-center gap-2 text-sm text-gray-400">
            Made with
            <Heart size={15} className="text-[#FFD43B] fill-[#FFD43B]" />
            for better healthcare
          </div>

          <div className="flex gap-5 text-sm text-gray-400">
            <Link href="/privacy-policy" className="hover:text-[#FFD43B] transition">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-[#FFD43B] transition">
              Terms
            </Link>
          </div>

        </div>
      </div>

    </footer>
  );
};

export default Footer;
