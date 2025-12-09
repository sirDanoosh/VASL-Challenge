import { GameProvider } from '@/context/GameContext';
import { Header } from '@/components/Header';
import "../../src/index.css"
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fa" dir="rtl">
      <body className="flex flex-col min-h-screen">
        <GameProvider>
          <Header />
          <main className="flex-1">{children}</main>
        </GameProvider>
      </body>
    </html>
  );
}