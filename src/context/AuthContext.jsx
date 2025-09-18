import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

const USER_STORE_KEY = 'lexi_demo_user';
const SESSION_STORE_KEY = 'lexi_demo_session';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
	const [user, setUser] = useState(null);

	useEffect(() => {
		try {
			const raw = localStorage.getItem(SESSION_STORE_KEY);
			if (raw) {
				const parsed = JSON.parse(raw);
				if (parsed?.email) setUser({ email: parsed.email });
			}
		} catch {}
	}, []);

	const register = (email, password) => {
		const record = { email, password };
		localStorage.setItem(USER_STORE_KEY, JSON.stringify(record));
		return true;
	};

	const login = (email, password) => {
		const saved = JSON.parse(localStorage.getItem(USER_STORE_KEY) || '{}');
		if (!saved.email || !saved.password) throw new Error('No demo account found. Please register first.');
		if (email.trim().toLowerCase() !== (saved.email || '').toLowerCase() || password !== saved.password) {
			throw new Error('Invalid credentials.');
		}
		const session = { email, ts: Date.now() };
		localStorage.setItem(SESSION_STORE_KEY, JSON.stringify(session));
		setUser({ email });
		return true;
	};

	const logout = () => {
		localStorage.removeItem(SESSION_STORE_KEY);
		setUser(null);
	};

	const value = useMemo(() => ({ user, register, login, logout }), [user]);

	return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);



