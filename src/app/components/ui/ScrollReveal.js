'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

export default function ScrollReveal({ children }) {
    const pathname = usePathname();
    const observerRef = useRef(null);

    useEffect(() => {
        // Create the IntersectionObserver
        observerRef.current = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                        // Stop observing once visible
                        observerRef.current?.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
        );

        return () => {
            observerRef.current?.disconnect();
        };
    }, []);

    // Re-observe elements whenever the route changes
    useEffect(() => {
        const observer = observerRef.current;
        if (!observer) return;

        // Small delay to let the new page content render
        const timer = setTimeout(() => {
            const elements = document.querySelectorAll('.reveal:not(.visible)');
            elements.forEach((el) => observer.observe(el));
        }, 50);

        return () => clearTimeout(timer);
    }, [pathname]);

    return <>{children}</>;
}
