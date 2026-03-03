import React from 'react';
import Header from './Header';
import Footer from './Footer';

interface LayoutProps {
  children: React.ReactNode;
  title?: string;
}

const Layout: React.FC<LayoutProps> = ({ children, title }) => {
  // Update document title
  React.useEffect(() => {
    if (title) {
      document.title = `${title} | AWS S3 Image Gallery`;
    } else {
      document.title = 'AWS S3 Image Gallery';
    }
  }, [title]);

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 dark:bg-slate-950">
      <Header />
      <main className="flex-grow pt-16">
        <div className="container mx-auto px-4 py-8">
          {title && (
            <div className="mb-8">
              <h1 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white">{title}</h1>
              <div className="mt-1 h-1 w-16 bg-teal-600 rounded"></div>
            </div>
          )}
          {children}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Layout;