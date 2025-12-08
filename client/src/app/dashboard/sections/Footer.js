import React from 'react';
import { Copyright, SquareArrowOutUpRight, Globe, Shield } from 'lucide-react';

const Select = ({ children }) => <div className="relative inline-block">{children}</div>;
const SelectTrigger = ({ children, className }) => (
  <button className={`inline-flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-md hover:bg-gray-50 transition-colors duration-200 ${className}`}>
    {children}
  </button>
);
const SelectValue = ({ placeholder }) => <span className="text-sm text-gray-700">{placeholder}</span>;
const SelectContent = ({ children }) => <div className="hidden">{children}</div>;
const SelectItem = ({ children }) => <div>{children}</div>;
const Separator = ({ orientation }) => (
  <div className={orientation === 'vertical' ? 'h-4 w-px bg-gray-300' : 'w-full h-px bg-gray-300'} />
);

export default function Footer() {
  return (
    <footer className="w-full bg-amber-50 border-t border-amber-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 py-4 md:py-0 md:h-16">
          {/* Left Section */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4">
            {/* Language Select */}
            <Select>
              <SelectTrigger className="w-full sm:w-[180px]">
                <Globe className="h-4 w-4 text-gray-600" />
                <SelectValue placeholder="Language" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="english">English</SelectItem>
                <SelectItem value="spanish">Spanish</SelectItem>
                <SelectItem value="others">Others</SelectItem>
              </SelectContent>
            </Select>

            {/* Privacy Link */}
            <a
              href="/privacy"
              className="inline-flex items-center gap-2 text-sm text-gray-700 hover:text-gray-900 transition-colors duration-200 group"
            >
              <Shield className="h-4 w-4 text-gray-600 group-hover:text-gray-900 transition-colors duration-200" />
              <span className="font-medium">Your Privacy Choices</span>
            </a>
          </div>

          {/* Right Section */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-0">
            <div className="flex flex-wrap items-center gap-3 text-sm">
              {/* Blog Link */}
              <a
                href="/blog"
                className="flex items-center gap-1 text-gray-700 hover:text-gray-900 transition-colors duration-200 group"
              >
                <span className="font-medium">Blog</span>
                <SquareArrowOutUpRight className="h-3.5 w-3.5 text-gray-500 group-hover:text-gray-900 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200" />
              </a>

              <Separator orientation="vertical" />

              {/* Docs Link */}
              <a
                href="/docs"
                className="flex items-center gap-1 text-gray-700 hover:text-gray-900 transition-colors duration-200 group"
              >
                <span className="font-medium">Docs</span>
                <SquareArrowOutUpRight className="h-3.5 w-3.5 text-gray-500 group-hover:text-gray-900 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200" />
              </a>

              <Separator orientation="vertical" />

              {/* Source Link */}
              <a
                href="/source"
                className="flex items-center gap-1 text-gray-700 hover:text-gray-900 transition-colors duration-200 group"
              >
                <span className="font-medium">Source</span>
                <SquareArrowOutUpRight className="h-3.5 w-3.5 text-gray-500 group-hover:text-gray-900 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200" />
              </a>

              <Separator orientation="vertical" className="hidden sm:block" />

              {/* Copyright */}
              <div className="flex items-center gap-1.5 text-gray-600 mt-2 sm:mt-0 w-full sm:w-auto">
                <Copyright className="h-4 w-4" />
                <span className="text-sm">Buppy Training 2025</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}