import React, { createContext, useContext, useState, useEffect } from 'react';
import { createClient } from '@supabase/supabase-js';
import api from '../lib/api';

// Create Supabase client directly in the frontend for OAuth
// These are PUBLIC keys — safe to use in the browser
const supabase = createClient(
    import.meta.env.VITE_SUPABASE_URL,
    import.meta.env.VITE_SUPABASE_ANON_KEY
);

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // On app load, check if user is already logged in
    useEffect(() => {
        // Check for existing session
        const savedUser = localStorage.getItem('givenchy_user');
        const savedToken = localStorage.getItem('givenchy_token');

        if (savedUser && savedToken) {
            setUser(JSON.parse(savedUser));
        }

        // Listen for OAuth redirects (Google login callback)
        // When user comes back from Google, Supabase fires this event
        const { data: { subscription } } = supabase.auth.onAuthStateChange(
            async (event, session) => {
                if (event === 'SIGNED_IN' && session) {
                    const userData = {
                        id: session.user.id,
                        email: session.user.email,
                        fullName: session.user.user_metadata?.full_name ||
                            session.user.user_metadata?.name ||
                            session.user.email,
                        avatar: session.user.user_metadata?.avatar_url ||
                            session.user.user_metadata?.picture ||
                            null,
                    };
                    localStorage.setItem('givenchy_token', session.access_token);
                    localStorage.setItem('givenchy_user', JSON.stringify(userData));
                    setUser(userData);
                }

                if (event === 'SIGNED_OUT') {
                    localStorage.removeItem('givenchy_token');
                    localStorage.removeItem('givenchy_user');
                    setUser(null);
                }
            }
        );

        setLoading(false);

        // Cleanup listener when component unmounts
        return () => subscription.unsubscribe();
    }, []);

    // EMAIL SIGNUP
    const signup = async (email, password, fullName) => {
        const res = await api.post('/auth/signup', { email, password, fullName });
        return res.data;
    };

    // EMAIL LOGIN
    const login = async (email, password) => {
        const res = await api.post('/auth/login', { email, password });
        const { user, token } = res.data;
        localStorage.setItem('givenchy_token', token);
        localStorage.setItem('givenchy_user', JSON.stringify(user));
        setUser(user);
        return res.data;
    };

    // GOOGLE LOGIN
    // This redirects the user to Google's login page
    // After login, Google redirects back to your app
    // The onAuthStateChange listener above handles the rest
    const loginWithGoogle = async () => {
        const { error } = await supabase.auth.signInWithOAuth({
            provider: 'google',
            options: {
                redirectTo: window.location.origin // redirects back to your app
            }
        });
        if (error) throw error;
    };

    // LOGOUT
    const logout = () => {
        localStorage.removeItem('givenchy_token');
        localStorage.removeItem('givenchy_user');
        setUser(null);
        supabase.auth.signOut();
    };

    return (
        <AuthContext.Provider value={{ user, loading, signup, login, loginWithGoogle, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
export { supabase };