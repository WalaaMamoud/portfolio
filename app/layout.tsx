import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Walaa Mahmoud — Full-Stack Developer',
  description:
    'Walaa Mahmoud, full-stack developer in Cairo. Tindous POS, Mali, TaskFlow.',
  icons: { icon: '/favicon.svg' },
};

/* Applies the saved theme before first paint so there is no flash. */
const themeBootstrap = `(function(){try{var t=localStorage.getItem('walaa-theme');if(t==='light'||t==='dark'){document.documentElement.setAttribute('data-theme',t);}}catch(e){}})();`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-theme="dark" id="top" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootstrap }} />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
