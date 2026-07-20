import '@/styles/globals.css';
import { ThemeProvider } from '@/app/providers/theme-provider';
import { Providers } from '@/app/providers';
import { ReactNode } from 'react';

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang='en' suppressHydrationWarning>
      <head />
      <body className='min-h-screen bg-background font-sans antialiased'>
        <Providers>
          <ThemeProvider attribute='class' defaultTheme='system' enableSystem>
            {children}
          </ThemeProvider>
        </Providers>
      </body>
    </html>
  );
}
