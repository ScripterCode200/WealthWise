'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

interface SearchItem {
    id: string;
    name: string;
    type: 'Page' | 'Calculator';
    href: string;
}

const SEARCH_ITEMS: SearchItem[] = [
    { id: 'home', name: 'Home', type: 'Page', href: '/' },
    { id: 'calculators', name: 'All Calculators', type: 'Page', href: '/calculators' },
    { id: 'sip', name: 'SIP Calculator', type: 'Calculator', href: '/calculators?type=sip' },
    { id: 'emi', name: 'EMI Calculator', type: 'Calculator', href: '/calculators?type=emi' },
    { id: 'goal', name: 'Goal Planner', type: 'Calculator', href: '/calculators?type=goal' },
    { id: 'tax', name: 'Tax Estimator', type: 'Calculator', href: '/calculators?type=tax' },
    { id: 'currency', name: 'Currency Converter', type: 'Calculator', href: '/calculators?type=currency' },
    { id: 'roi', name: 'ROI Calculator', type: 'Calculator', href: '/calculators?type=roi' },
];

interface SearchPaletteProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function SearchPalette({ isOpen, onClose }: SearchPaletteProps) {
    const [query, setQuery] = useState('');
    const [results, setResults] = useState<SearchItem[]>(SEARCH_ITEMS);
    const [selectedIndex, setSelectedIndex] = useState(0);
    const inputRef = useRef<HTMLInputElement>(null);
    const router = useRouter();

    const resultsRef = useRef(results);
    const selectedIndexRef = useRef(selectedIndex);
    const onCloseRef = useRef(onClose);
    const routerRef = useRef(router);

    useEffect(() => {
        resultsRef.current = results;
    }, [results]);

    useEffect(() => {
        selectedIndexRef.current = selectedIndex;
    }, [selectedIndex]);

    useEffect(() => {
        onCloseRef.current = onClose;
    }, [onClose]);

    useEffect(() => {
        routerRef.current = router;
    }, [router]);

    useEffect(() => {
        if (isOpen) {
            setTimeout(() => inputRef.current?.focus(), 50);
            setQuery('');
            setResults(SEARCH_ITEMS);
            setSelectedIndex(0);
        }
    }, [isOpen]);

    useEffect(() => {
        const filtered = SEARCH_ITEMS.filter(item =>
            item.name.toLowerCase().includes(query.toLowerCase())
        );
        setResults(filtered);
        setSelectedIndex(0);
    }, [query]);

    useEffect(() => {
        if (!isOpen) return;

        const handleKeyDown = (e: KeyboardEvent) => {
            const currentResults = resultsRef.current;
            const currentIndex = selectedIndexRef.current;
            const close = onCloseRef.current;
            const routerInstance = routerRef.current;

            if (e.key === 'ArrowDown') {
                e.preventDefault();
                setSelectedIndex((currentIndex + 1) % currentResults.length);
            } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                setSelectedIndex((currentIndex - 1 + currentResults.length) % currentResults.length);
            } else if (e.key === 'Enter') {
                e.preventDefault();
                if (currentResults[currentIndex]) {
                    routerInstance.push(currentResults[currentIndex].href);
                    close();
                }
            } else if (e.key === 'Escape') {
                close();
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isOpen]);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-start justify-center pt-32 px-4">
            <div
                className="fixed inset-0 bg-black/30 backdrop-blur-sm"
                onClick={onClose}
            ></div>

            <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden border border-[#E0E0E0]">
                <div className="flex items-center gap-4 px-6 py-5 border-b border-[#F4F4F4]">
                    <svg className="w-6 h-6 text-[#525252] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                    <input
                        ref={inputRef}
                        type="text"
                        placeholder="Search for calculators, pages..."
                        className="flex-1 bg-transparent text-[#161616] placeholder-[#8D8D8D] focus:outline-none text-lg"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                    />
                    <kbd className="hidden sm:inline-flex items-center gap-1 px-2 py-1 text-xs font-medium text-[#8D8D8D] bg-[#F4F4F4] border border-[#E0E0E0] rounded">
                        ESC
                    </kbd>
                </div>

                <div className="max-h-[400px] overflow-y-auto">
                    {results.length === 0 ? (
                        <div className="px-6 py-12 text-center">
                            <p className="text-[#8D8D8D] text-base">No results found for &quot;{query}&quot;</p>
                        </div>
                    ) : (
                        <div className="py-2">
                            {results.map((item, index) => (
                                <Link
                                    key={item.id}
                                    href={item.href}
                                    onClick={onClose}
                                    className={`flex items-center justify-between px-6 py-4 transition-colors ${index === selectedIndex ? 'bg-[#F4F4F4]' : 'hover:bg-[#FAFAFA]'
                                        }`}
                                    onMouseEnter={() => setSelectedIndex(index)}
                                >
                                    <div className="flex items-center gap-3">
                                        <div className={`w-2 h-2 rounded-full ${item.type === 'Calculator' ? 'bg-[#0F62FE]' : 'bg-[#8D8D8D]'}`}></div>
                                        <span className="text-[#161616] font-medium text-base">{item.name}</span>
                                    </div>
                                    <span className="text-xs font-medium text-[#8D8D8D] uppercase tracking-wider px-2 py-1 bg-white border border-[#E0E0E0] rounded">
                                        {item.type}
                                    </span>
                                </Link>
                            ))}
                        </div>
                    )}
                </div>

                <div className="px-6 py-3 bg-[#FAFAFA] border-t border-[#F4F4F4] flex items-center justify-between text-xs text-[#8D8D8D]">
                    <div className="flex items-center gap-4">
                        <span className="flex items-center gap-1.5">
                            <kbd className="px-1.5 py-0.5 bg-white border border-[#E0E0E0] rounded font-mono">↑</kbd>
                            <kbd className="px-1.5 py-0.5 bg-white border border-[#E0E0E0] rounded font-mono">↓</kbd>
                            <span className="ml-1">Navigate</span>
                        </span>
                        <span className="flex items-center gap-1.5">
                            <kbd className="px-1.5 py-0.5 bg-white border border-[#E0E0E0] rounded font-mono">↵</kbd>
                            <span className="ml-1">Select</span>
                        </span>
                    </div>
                    <span className="flex items-center gap-1.5">
                        <kbd className="px-1.5 py-0.5 bg-white border border-[#E0E0E0] rounded font-mono">ESC</kbd>
                        <span className="ml-1">Close</span>
                    </span>
                </div>
            </div>
        </div>
    );
}
