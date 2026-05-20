import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: '链灵·唤醒 | ChainSpirit: Awakening',
  description: '仪式感 AI 链上精灵唤醒与共生工具 — imToken 10周年 AI共创作品 | Your Digital World, Under Your Control',
  keywords: ['imToken', 'ChainSpirit', '链灵', 'AI', 'Web3', 'Security', 'Self-Custodial'],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN" className="dark">
      <body className="bg-spirit-deep text-white antialiased">
        {children}
      </body>
    </html>
  );
}
