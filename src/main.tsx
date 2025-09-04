import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.tsx';
import './index.css';
import { SupabaseProvider } from './contexts/SupabaseContext.tsx';
import { SUPABASE_INIT_ERROR } from './lib/supabaseClient.ts';
import { MissingEnvVarsScreen } from './components/errors/MissingEnvVarsScreen.tsx';
import { ThemeProvider } from './contexts/ThemeContext.tsx';

const rootElement = document.getElementById('root')!;
const root = createRoot(rootElement);

// We need to wrap the error screen in ThemeProvider to respect dark/light mode
const AppWrapper = () => {
  if (SUPABASE_INIT_ERROR) {
    return <MissingEnvVarsScreen error={SUPABASE_INIT_ERROR} />;
  }

  return (
    <BrowserRouter>
      <SupabaseProvider>
        <App />
      </SupabaseProvider>
    </BrowserRouter>
  );
};

root.render(
  <StrictMode>
    <ThemeProvider>
      <AppWrapper />
    </ThemeProvider>
  </StrictMode>
);
