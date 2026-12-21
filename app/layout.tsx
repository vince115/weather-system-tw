import type { Metadata } from 'next';
import './globals.css';
import { Providers } from './providers';

const title = '台灣氣象監測｜Taiwan Weather Visualizer';
const description = '整合中央氣象署資料的台灣天氣儀表板：即時觀測、一週預報與地震資訊。';

export const metadata: Metadata = {
  metadataBase: new URL('https://weather-system-tw.vince115.workers.dev'),
  title,
  description,
  // "./" 會依目前頁面解析，子頁面才會有自己的網址
  alternates: { canonical: './' },
  openGraph: { type: 'website', locale: 'zh_TW', siteName: 'Taiwan Weather Visualizer', url: './', title, description },
  twitter: { card: 'summary', title, description },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-TW">
      <body className="min-h-screen bg-slate-950 text-slate-100 antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
