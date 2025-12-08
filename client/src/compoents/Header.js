"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { Squash as Hamburger } from "hamburger-react";
import { Globe, ChevronDown } from "lucide-react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [isLangDropdownOpen, setIsLangDropdownOpen] = useState(false);
  const langDropdownRef = useRef(null);
  const navRef = useRef(null);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    if (!isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  };

  const handleDropdown = (index) => {
    setActiveDropdown(activeDropdown === index ? null : index);
  };

  const navItems = [
    {
      label: "Home",
      href: "#home",
    },
    {
      label: "Programs",
      href: "/programs",
      dropdown: [
        { label: "All Programs", href: "/programs" },
        { label: "Communication Skills", href: "/course-item" },
        { label: "Leadership Skills", href: "#course-2" },
        { label: "Self Improvement", href: "#course-3" },
        { label: "Finance", href: "#course-3" },
      ],
    },
    {
      label: "Events",
      href: "#events",
    },
    {
      label: "Gallery",
      href: "#gallery",
    },
    {
      label: "About Us",
      href: "#about-us",
    },
    {
      label: "Contact Us",
      href: "#contact-us",
    },
  ];

  const languages = [
    { code: "en", label: "English" },
    { code: "es", label: "Español" },
    { code: "fr", label: "Français" },
    { code: "de", label: "Deutsch" },
  ];

  const [selectedLanguage, setSelectedLanguage] = useState("en");

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        langDropdownRef.current &&
        !langDropdownRef.current.contains(event.target)
      ) {
        setIsLangDropdownOpen(false);
      }
      if (navRef.current && !navRef.current.contains(event.target)) {
        setActiveDropdown(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full bg-background border-b border-border backdrop-blur-sm bg-opacity-95">
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="flex items-center">
              <Image
                src="/mobile UI/nv-logo.png"
                alt="Buppy Training Logo"
                width={60}
                height={30}
                className="h-5 w-20 md:h-5 md:w-30"
                priority
                unoptimized
              />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div
            ref={navRef}
            className="hidden lg:flex lg:items-center lg:space-x-8 xl:space-x-12"
          >
            {navItems.map((item, index) => (
              <div key={index} className="relative group">
                {item.dropdown ? (
                  <div className="relative">
                    <button
                      onClick={() => handleDropdown(index)}
                      className="flex items-center space-x-1 text-text-primary hover:text-accent-purple transition-colors duration-200 font-medium text-sm xl:text-base py-2"
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-200 ${
                          activeDropdown === index ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {activeDropdown === index && (
                      <div className="absolute top-full left-0 mt-2 w-56 bg-card-bg backdrop-blur-md rounded-lg shadow-lg border border-border py-2 animate-in fade-in slide-in-from-top-2 duration-200">
                        {item.dropdown.map((subItem, subIndex) => (
                          <a
                            key={subIndex}
                            href={subItem.href}
                            className="block px-4 py-2.5 text-text-secondary hover:text-text-primary hover:bg-hover-bg transition-colors duration-150 text-sm"
                          >
                            {subItem.label}
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <a
                    href={item.href}
                    className="text-text-primary hover:text-accent-purple transition-colors duration-200 font-medium text-sm xl:text-base py-2"
                  >
                    {item.label}
                  </a>
                )}
              </div>
            ))}
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center space-x-4 md:space-x-6">
            {/* Language Selector */}
            <div ref={langDropdownRef} className="relative">
              <button
                onClick={() => setIsLangDropdownOpen(!isLangDropdownOpen)}
                className="flex items-center space-x-1.5 text-text-secondary hover:text-text-primary transition-colors duration-200 p-2 rounded-lg hover:bg-hover-bg"
                aria-label="Select language"
              >
                <Globe className="w-5 h-5" />
                <span className="hidden sm:inline text-sm font-medium uppercase">
                  {selectedLanguage}
                </span>
              </button>
              {isLangDropdownOpen && (
                <div className="absolute right-0 top-full mt-2 w-40 bg-card-bg backdrop-blur-md rounded-lg shadow-lg border border-border py-2 animate-in fade-in slide-in-from-top-2 duration-200">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => {
                        setSelectedLanguage(lang.code);
                        setIsLangDropdownOpen(false);
                      }}
                      className={`w-full text-left px-4 py-2.5 text-sm transition-colors duration-150 ${
                        selectedLanguage === lang.code
                          ? "text-accent-purple font-semibold bg-hover-bg"
                          : "text-text-secondary hover:text-text-primary hover:bg-hover-bg"
                      }`}
                    >
                      {lang.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* CTA Button - Desktop */}
            <a
              href="#membership"
              className="hidden md:inline-block gradient-primary text-text-light px-6 py-2.5 rounded-full font-semibold text-sm hover:opacity-90 transition-opacity duration-200"
            >
              Get Started
            </a>

            {/* Hamburger Menu - Mobile */}
            <div className="lg:hidden">
              <Hamburger
                toggled={isMenuOpen}
                toggle={toggleMenu}
                size={24}
                color={isMenuOpen ? "#6A0572" : "#1A1A2E"}
              />
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={`lg:hidden fixed inset-0 top-16 bg-background z-40 transform transition-transform duration-300 ease-in-out ${
            isMenuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex flex-col h-full overflow-y-auto px-4 py-6 space-y-1">
            {navItems.map((item, index) => (
              <div key={index} className="border-b border-border pb-4 mb-4">
                {item.dropdown ? (
                  <div>
                    <button
                      onClick={() => handleDropdown(`mobile-${index}`)}
                      className="flex items-center justify-between w-full text-left text-text-primary font-semibold text-lg py-3"
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`w-5 h-5 transition-transform duration-200 ${
                          activeDropdown === `mobile-${index}`
                            ? "rotate-180"
                            : ""
                        }`}
                      />
                    </button>
                    {activeDropdown === `mobile-${index}` && (
                      <div className="mt-2 space-y-1 pl-4">
                        {item.dropdown.map((subItem, subIndex) => (
                          <a
                            key={subIndex}
                            href={subItem.href}
                            onClick={toggleMenu}
                            className="block py-2.5 text-text-secondary hover:text-accent-purple transition-colors duration-150"
                          >
                            {subItem.label}
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <a
                    href={item.href}
                    onClick={toggleMenu}
                    className="block text-text-primary font-semibold text-lg py-3 hover:text-accent-purple transition-colors duration-150"
                  >
                    {item.label}
                  </a>
                )}
              </div>
            ))}
            {/* Mobile CTA */}
            <a
              href="#membership"
              onClick={toggleMenu}
              className="mt-6 gradient-primary text-text-light px-6 py-3 rounded-full font-semibold text-center hover:opacity-90 transition-opacity duration-200"
            >
              Get Started
            </a>
          </div>
        </div>

        {/* Overlay for mobile menu */}
        {isMenuOpen && (
          <div
            className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-30 top-16"
            onClick={toggleMenu}
          />
        )}
      </nav>
    </header>
  );
}
