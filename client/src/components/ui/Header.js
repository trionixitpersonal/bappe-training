"use client";

import { useState, useEffect, useRef, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { Squash as Hamburger } from "hamburger-react";
import { Globe, ChevronDown } from "lucide-react";

const base_url = process.env.NEXT_PUBLIC_API_BASE_URL;

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [isLangDropdownOpen, setIsLangDropdownOpen] = useState(false);
  const [programs, setPrograms] = useState([]);
  const langDropdownRef = useRef(null);
  const navRef = useRef(null);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    if (!isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
      setActiveDropdown(null); // Reset dropdown when closing menu
    }
  };

  const handleDropdown = (index) => {
    setActiveDropdown(activeDropdown === index ? null : index);
  };

  // Fetch programs from API
  useEffect(() => {
    const fetchPrograms = async () => {
      try {
        const response = await fetch(`${base_url}/public/read/programs_short`);
        if (response.ok) {
          const data = await response.json();
          setPrograms(data);
        }
      } catch (error) {
        console.error("Error fetching programs:", error);
      }
    };

    fetchPrograms();
  }, []);

  // Generate navItems with dynamic programs dropdown
  const navItems = useMemo(() => {
    const programsDropdown = [
      { label: "All Programs", href: "/programs" },
      ...programs.map((program) => ({
        label: program.title,
        href: `/programs/${program.slug}`,
      })),
    ];

    return [
      {
        label: "Home",
        href: "/",
      },
      {
        label: "Programs",
        href: "/programs",
        dropdown: programsDropdown,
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
  }, [programs]);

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

  // Reset body overflow when component unmounts
  useEffect(() => {
    return () => {
      document.body.style.overflow = "unset";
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
                          <Link
                            key={subIndex}
                            href={subItem.href}
                            className="block px-4 py-2.5 text-text-secondary hover:text-text-primary hover:bg-hover-bg transition-colors duration-150 text-sm"
                          >
                            {subItem.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    href={item.href}
                    className="text-text-primary hover:text-accent-purple transition-colors duration-200 font-medium text-sm xl:text-base py-2"
                  >
                    {item.label}
                  </Link>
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
            <Link
              href="#membership"
              className="hidden md:inline-block gradient-primary text-text-light px-6 py-2.5 rounded-full font-semibold text-sm hover:opacity-90 transition-opacity duration-200"
            >
              Get Started
            </Link>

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
        {isMenuOpen && (
          <>
            {/* Overlay for mobile menu */}
            <div
              className="lg:hidden fixed inset-0 bg-black/60 z-40 top-16"
              onClick={toggleMenu}
            />

            {/* Mobile Menu Content */}
            <div className="lg:hidden fixed inset-x-0 top-16 bottom-0 bg-background z-50 overflow-y-auto">
              <div className="flex flex-col px-4 py-6 space-y-1">
                {navItems.map((item, index) => (
                  <div
                    key={index}
                    className="border-b border-border last:border-b-0"
                  >
                    {item.dropdown ? (
                      <div>
                        <button
                          onClick={() => handleDropdown(`mobile-${index}`)}
                          className="flex items-center justify-between w-full text-left text-text-primary font-semibold text-base py-4"
                        >
                          <span>{item.label}</span>
                          <ChevronDown
                            className={`w-5 h-5 transition-transform duration-200 flex-shrink-0 ${
                              activeDropdown === `mobile-${index}`
                                ? "rotate-180"
                                : ""
                            }`}
                          />
                        </button>
                        <div
                          className={`overflow-hidden transition-all duration-300 ${
                            activeDropdown === `mobile-${index}`
                              ? "max-h-[500px] opacity-100"
                              : "max-h-0 opacity-0"
                          }`}
                        >
                          <div className="pb-3 space-y-1">
                            {item.dropdown.map((subItem, subIndex) => (
                              <Link
                                key={subIndex}
                                href={subItem.href}
                                onClick={toggleMenu}
                                className="block py-2.5 pl-6 pr-4 text-text-secondary hover:text-accent-purple hover:bg-hover-bg rounded-lg transition-colors duration-150"
                              >
                                {subItem.label}
                              </Link>
                            ))}
                          </div>
                        </div>
                      </div>
                    ) : (
                      <Link
                        href={item.href}
                        onClick={toggleMenu}
                        className="block text-text-primary font-semibold text-base py-4 hover:text-accent-purple transition-colors duration-150"
                      >
                        {item.label}
                      </Link>
                    )}
                  </div>
                ))}

                {/* Mobile CTA */}
                <div className="pt-4">
                  <Link
                    href="#membership"
                    onClick={toggleMenu}
                    className="block gradient-primary text-text-light px-6 py-3 rounded-full font-semibold text-center hover:opacity-90 transition-opacity duration-200"
                  >
                    Get Started
                  </Link>
                </div>
              </div>
            </div>
          </>
        )}
      </nav>
    </header>
  );
}
