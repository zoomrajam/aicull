import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export let SUPABASE_INIT_ERROR: string | null = null;

let urlToUse = supabaseUrl;
let keyToUse = supabaseAnonKey;

// Check for missing, placeholder, or invalid environment variables.
// A valid Supabase URL must start with 'http'. We also check for the placeholder text.
if (!urlToUse || !keyToUse || !urlToUse.startsWith('http') || urlToUse.includes('YOU***')) {
  SUPABASE_INIT_ERROR = 'Supabase environment variables are missing or invalid.';
  console.error(
    'ACTION REQUIRED: The application is paused because your Supabase credentials are not set. Please open the .env file, replace the placeholder values with your real credentials from the Supabase dashboard, and then restart the development server.'
  );

  // Provide syntactically valid dummy credentials to prevent the app from crashing on startup.
  // This allows our error screen in main.tsx to be displayed instead of a blank page.
  urlToUse = 'http://localhost:54321'; // A valid but non-existent URL format.
  keyToUse = 'dummy-key-to-prevent-crash'; // A valid but non-functional key.
}

// This will now create a client without crashing, even with invalid initial env vars.
// The error screen will be shown because SUPABASE_INIT_ERROR is set.
export const supabase = createClient(urlToUse, keyToUse);
