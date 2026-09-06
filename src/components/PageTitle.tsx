import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export default function PageTitle() {
    const location = useLocation();
    useEffect(() => {
        const path = location.pathname;
        if (path.startsWith('/demoninfo')) {
            return; // Handled by Demoninfo.tsx
        }
        let title = "Hanabi Ranking";
        if (path === '/demonlist') {
            title = "Demonlist - Hanabi Ranking";
        } else if (path === '/waifu') {
            title = "Waifu - Hanabi Ranking";
        } else if (path === '/about') {
            title = "About - Hanabi Ranking";
        }
        document.title = title;
    }, [location.pathname, location.search]);
    return null;
}