'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';

export default function Navbar() {
    const pathname = usePathname();
    const router = useRouter();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [searchOpen, setSearchOpen] = useState(false);
    const [query, setQuery] = useState('');
    const [selectedIndex, setSelectedIndex] = useState(0);
    const searchRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    const navLinks = [
        { name: 'Home', href: '/' },
        { name: 'Calculators', href: '/calculators' },
        { name: 'Market', href: '/market' },
        { name: 'Learn', href: '/learn' },
    ];

    const searchItems = [
        { id: 'home', name: 'Home', type: 'Page', href: '/' },
        { id: 'calculators', name: 'All Calculators', type: 'Page', href: '/calculators' },
        { id: 'sip', name: 'SIP Calculator', type: 'Calculator', href: '/calculators?type=sip' },
        { id: 'emi', name: 'EMI Calculator', type: 'Calculator', href: '/calculators?type=emi' },
        { id: 'goal', name: 'Goal Planner', type: 'Calculator', href: '/calculators?type=goal' },
        { id: 'tax', name: 'Tax Estimator', type: 'Calculator', href: '/calculators?type=tax' },
        { id: 'currency', name: 'Currency Converter', type: 'Calculator', href: '/calculators?type=currency' },
        { id: 'roi', name: 'ROI Calculator', type: 'Calculator', href: '/calculators?type=roi' },
    ];

    const results = searchItems.filter(item =>
        item.name.toLowerCase().includes(query.toLowerCase())
    );

    // Handle Cmd+K shortcut
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
                e.preventDefault();
                setSearchOpen(true);
                setTimeout(() => inputRef.current?.focus(), 50);
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, []);

    // Handle click outside
    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
                setSearchOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    // Handle keyboard navigation
    useEffect(() => {
        if (!searchOpen) return;

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'ArrowDown') {
                e.preventDefault();
                setSelectedIndex(prev => (prev + 1) % results.length);
            } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                setSelectedIndex(prev => (prev - 1 + results.length) % results.length);
            } else if (e.key === 'Enter') {
                e.preventDefault();
                if (results[selectedIndex]) {
                    router.push(results[selectedIndex].href);
                    setSearchOpen(false);
                    setQuery('');
                }
            } else if (e.key === 'Escape') {
                setSearchOpen(false);
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [searchOpen, results, selectedIndex, router]);

    // Reset selected index when query changes
    useEffect(() => {
        setSelectedIndex(0);
    }, [query]);

    const handleSearchClick = () => {
        setSearchOpen(!searchOpen);
        if (!searchOpen) {
            setTimeout(() => inputRef.current?.focus(), 50);
        }
    };

    const handleResultClick = (href: string) => {
        router.push(href);
        setSearchOpen(false);
        setQuery('');
    };

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-[#E0E0E0]">
            <div className="max-w-[1440px] mx-auto px-6 md:px-12 py-4">
                <div className="flex items-center justify-between">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2 group">
                        <div className="w-8 h-8 bg-[#161616] rounded-lg flex items-center justify-center text-white font-bold text-lg group-hover:bg-[#0F62FE] transition-colors duration-300">
                            W
                        </div>
                        <span className="font-display text-xl font-bold text-[#161616] tracking-tight">
                            WealthWise
                        </span>
                    </Link>

                    {/* Centered Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-8 absolute left-1/2 -translate-x-1/2">
                        {navLinks.map((link) => {
                            const isActive = pathname === link.href;
                            return (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    className={`relative text-sm font-medium transition-colors duration-300 group ${isActive ? 'text-[#161616]' : 'text-[#525252] hover:text-[#161616]'
                                        }`}
                                >
                                    {link.name}
                                    <span
                                        className={`absolute -bottom-1 left-0 h-[2px] bg-[#0F62FE] rounded-full transition-all duration-300 ease-out ${isActive ? 'w-full' : 'w-0 group-hover:w-full'
                                            }`}
                                    ></span>
                                </Link>
                            );
                        })}
                    </div>

                    {/* Search - Desktop */}
                    <div className="hidden md:block relative" ref={searchRef}>
                        <button
                            onClick={handleSearchClick}
                            className="flex items-center gap-2 px-4 py-2 text-sm text-[#525252] bg-[#F4F4F4] hover:bg-[#E0E0E0] rounded-lg transition-colors"
                        >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                            <span>Search</span>
                            <kbd className="hidden lg:inline-flex items-center px-1.5 py-0.5 text-xs font-medium text-[#8D8D8D] bg-white border border-[#C6C6C6] rounded">
                                ⌘K
                            </kbd>
                        </button>

                        {/* Search Dropdown */}
                        {searchOpen && (
                            <div className="absolute top-full right-0 mt-2 w-[500px] bg-white rounded-xl shadow-2xl border border-[#E0E0E0] overflow-hidden">
                                <div className="flex items-center gap-3 px-4 py-3 border-b border-[#F4F4F4]">
                                    <svg className="w-5 h-5 text-[#525252]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                    </svg>
                                    <input
                                        ref={inputRef}
                                        type="text"
                                        placeholder="Search calculators, pages..."
                                        className="flex-1 bg-transparent text-[#161616] placeholder-[#8D8D8D] focus:outline-none"
                                        value={query}
                                        onChange={(e) => setQuery(e.target.value)}
                                    />
                                </div>

                                <div className="max-h-[400px] overflow-y-auto">
                                    {results.length === 0 ? (
                                        <div className="px-4 py-8 text-center text-[#8D8D8D] text-sm">
                                            No results found
                                        </div>
                                    ) : (
                                        <div className="py-2">
                                            {results.map((item, index) => (
                                                <button
                                                    key={item.id}
                                                    onClick={() => handleResultClick(item.href)}
                                                    onMouseEnter={() => setSelectedIndex(index)}
                                                    className={`w-full flex items-center justify-between px-4 py-3 transition-colors text-left ${index === selectedIndex ? 'bg-[#F4F4F4]' : 'hover:bg-[#FAFAFA]'
                                                        }`}
                                                >
                                                    <div className="flex items-center gap-3">
                                                        <div className={`w-2 h-2 rounded-full ${item.type === 'Calculator' ? 'bg-[#0F62FE]' : 'bg-[#8D8D8D]'}`}></div>
                                                        <span className="text-[#161616] font-medium text-sm">{item.name}</span>
                                                    </div>
                                                    <span className="text-xs font-medium text-[#8D8D8D] uppercase">
                                                        {item.type}
                                                    </span>
                                                </button>
                                            ))}
                                        </div>
                                    )}
                                </div>

                                <div className="px-4 py-2 bg-[#FAFAFA] border-t border-[#F4F4F4] flex items-center justify-between text-xs text-[#8D8D8D]">
                                    <span>↑↓ Navigate</span>
                                    <span>↵ Select</span>
                                    <span>ESC Close</span>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden flex items-center gap-3">
                        <button
                            onClick={handleSearchClick}
                            className="p-2 text-[#525252] hover:text-[#161616] transition-colors"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                        </button>
                        <button
                            className="p-2 text-[#161616] focus:outline-none"
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        >
                            <div className="w-6 h-5 relative flex flex-col justify-between">
                                <span className={`w-full h-0.5 bg-current rounded-full transition-all duration-300 ${mobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`} />
                                <span className={`w-full h-0.5 bg-current rounded-full transition-all duration-300 ${mobileMenuOpen ? 'opacity-0' : ''}`} />
                                <span className={`w-full h-0.5 bg-current rounded-full transition-all duration-300 ${mobileMenuOpen ? '-rotate-45 -translate-y-2.5' : ''}`} />
                            </div>
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                {mobileMenuOpen && (
                    <div className="md:hidden mt-4 pt-4 border-t border-[#E0E0E0]">
                        <div className="flex flex-col space-y-3">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    className={`text-sm font-medium transition-colors py-2 ${pathname === link.href ? 'text-[#0F62FE]' : 'text-[#525252]'
                                        }`}
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    {link.name}
                                </Link>
                            ))}
                        </div>
                    </div>
                )}

                {/* Mobile Search Dropdown */}
                {searchOpen && (
                    <div className="md:hidden mt-4 pt-4 border-t border-[#E0E0E0]" ref={searchRef}>
                        <div className="bg-white rounded-xl border border-[#E0E0E0] overflow-hidden">
                            <div className="flex items-center gap-3 px-4 py-3 border-b border-[#F4F4F4]">
                                <svg className="w-5 h-5 text-[#525252]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                </svg>
                                <input
                                    ref={inputRef}
                                    type="text"
                                    placeholder="Search calculators, pages..."
                                    className="flex-1 bg-transparent text-[#161616] placeholder-[#8D8D8D] focus:outline-none"
                                    value={query}
                                    onChange={(e) => setQuery(e.target.value)}
                                />
                            </div>

                            <div className="max-h-[300px] overflow-y-auto">
                                {results.length === 0 ? (
                                    <div className="px-4 py-8 text-center text-[#8D8D8D] text-sm">
                                        No results found
                                    </div>
                                ) : (
                                    <div className="py-2">
                                        {results.map((item, index) => (
                                            <button
                                                key={item.id}
                                                onClick={() => handleResultClick(item.href)}
                                                onMouseEnter={() => setSelectedIndex(index)}
                                                className={`w-full flex items-center justify-between px-4 py-3 transition-colors text-left ${index === selectedIndex ? 'bg-[#F4F4F4]' : 'hover:bg-[#FAFAFA]'
                                                    }`}
                                            >
                                                <div className="flex items-center gap-3">
                                                    <div className={`w-2 h-2 rounded-full ${item.type === 'Calculator' ? 'bg-[#0F62FE]' : 'bg-[#8D8D8D]'}`}></div>
                                                    <span className="text-[#161616] font-medium text-sm">{item.name}</span>
                                                </div>
                                                <span className="text-xs font-medium text-[#8D8D8D] uppercase">
                                                    {item.type}
                                                </span>
                                            </button>
                                        ))}
                                    </div>
                                )}
                            </div>

                            <div className="px-4 py-2 bg-[#FAFAFA] border-t border-[#F4F4F4] flex items-center justify-between text-xs text-[#8D8D8D]">
                                <span>Tap to select</span>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </nav>
    );
}
