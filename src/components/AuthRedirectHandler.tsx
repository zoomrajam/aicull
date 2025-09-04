import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabaseClient';

/**
 * This is a non-rendering component that handles global authentication redirects.
 * By listening to Supabase's auth events, it can navigate imperatively,
 * solving race conditions between state updates and declarative redirects.
 */
export const AuthRedirectHandler = () => {
    const navigate = useNavigate();

    useEffect(() => {
        const { data: { subscription } } = supabase.auth.onAuthStateChange((event) => {
            // On sign out, we always want to return to the public home page.
            if (event === 'SIGNED_OUT') {
                navigate('/', { replace: true });
            }
        });

        // Cleanup the subscription when the component unmounts
        return () => {
            subscription.unsubscribe();
        };
    }, [navigate]);

    return null; // This component does not render anything to the DOM
};
