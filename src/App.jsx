import React from 'react';
import { ThemeProvider } from './contexts/ThemeContext';
// import { Toaster } from 'react-hot-toast';
import Header from './components/Header.jsx';
import Hero from './components/HomePage.jsx';
import Mission from './components/About.jsx';
  import Programs from './components/Programs.jsx';
import Contact from './components/Contact.jsx';
import ApiDemo from './components/ApiDemo.jsx';
import Footer from './components/Footer.jsx';
import Volunteer from './components/Volunteer .jsx';
import Articles from './components/Articles.jsx';

function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300">
        <Header />
        <main>
          <Hero />
          <Mission />
          <Programs />
          <ApiDemo />
          <Volunteer />
          <Articles />
          <Contact />
        </main>
        <Footer />
        {/* <Toaster
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: 'var(--toast-bg)',
              color: 'var(--toast-color)',
            },
            success: {
              iconTheme: {
                primary: '#10b981',
                secondary: '#ffffff',
              },
            },
            error: {
              iconTheme: {
                primary: '#ef4444',
                secondary: '#ffffff',
              },
            },
          }}
        /> */}
      </div>
    </ThemeProvider>
  );
}

export default App;

