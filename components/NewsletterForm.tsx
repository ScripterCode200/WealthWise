'use client';

import React, { useState } from 'react';

export default function NewsletterForm() {
    const [email, setEmail] = useState('');
    const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
            setStatus('error');
            return;
        }

        // Mock API call / Local Storage
        localStorage.setItem('newsletter_email', email);
        setStatus('success');
        setEmail('');

        setTimeout(() => setStatus('idle'), 3000);
    };

    return (
        <div className="bg-[#F4F4F4] rounded-2xl p-8 border border-[#C6C6C6]">
            <h3 className="text-xl font-semibold text-[#161616] mb-2">
                Stay Updated
            </h3>
            <p className="text-sm text-[#525252] mb-6">
                Get the latest financial insights and calculator updates directly to your inbox.
            </p>
            <form onSubmit={handleSubmit} className="space-y-3">
                <div>
                    <label htmlFor="email" className="sr-only">Email address</label>
                    <input
                        type="email"
                        id="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => {
                            setEmail(e.target.value);
                            if (status === 'error') setStatus('idle');
                        }}
                        className={`w-full px-4 py-3 rounded-lg border ${status === 'error' ? 'border-red-500 focus:border-red-500' : 'border-[#C6C6C6] focus:border-[#0F62FE]'} focus:outline-none transition-colors`}
                    />
                    {status === 'error' && (
                        <p className="text-xs text-red-500 mt-1">Please enter a valid email address.</p>
                    )}
                </div>
                <button
                    type="submit"
                    className="w-full px-6 py-3 bg-[#161616] text-white font-medium rounded-lg hover:bg-[#262626] transition-colors disabled:opacity-70"
                    disabled={status === 'success'}
                >
                    {status === 'success' ? 'Subscribed!' : 'Subscribe Now'}
                </button>
            </form>
        </div>
    );
}
