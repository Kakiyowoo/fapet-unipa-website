import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface AuthContextType {
    isAuthenticated: boolean;
    adminName: string;
    login: (username: string, password: string) => boolean;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

// Default admin credentials
const ADMIN_CREDENTIALS = {
    username: 'admin',
    password: 'fapet2026',
    name: 'Administrator Fapet'
};

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [adminName, setAdminName] = useState('');

    useEffect(() => {
        const session = localStorage.getItem('fapet_admin_session');
        if (session) {
            try {
                const data = JSON.parse(session);
                if (data.isLoggedIn && data.expiry > Date.now()) {
                    setIsAuthenticated(true);
                    setAdminName(data.name);
                } else {
                    localStorage.removeItem('fapet_admin_session');
                }
            } catch {
                localStorage.removeItem('fapet_admin_session');
            }
        }
    }, []);

    const login = (username: string, password: string): boolean => {
        if (username === ADMIN_CREDENTIALS.username && password === ADMIN_CREDENTIALS.password) {
            const session = {
                isLoggedIn: true,
                name: ADMIN_CREDENTIALS.name,
                expiry: Date.now() + (24 * 60 * 60 * 1000) // 24 hours
            };
            localStorage.setItem('fapet_admin_session', JSON.stringify(session));
            setIsAuthenticated(true);
            setAdminName(ADMIN_CREDENTIALS.name);
            return true;
        }
        return false;
    };

    const logout = () => {
        localStorage.removeItem('fapet_admin_session');
        setIsAuthenticated(false);
        setAdminName('');
        window.location.hash = '#/';
    };

    return (
        <AuthContext.Provider value={{ isAuthenticated, adminName, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = (): AuthContextType => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
