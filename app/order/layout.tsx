import { Bebas_Neue } from 'next/font/google';

const bebasNeue = Bebas_Neue({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-bebas',
  display: 'swap',
});

export default function OrderLayout({ children }: { children: React.ReactNode }) {
  return <div className={bebasNeue.variable}>{children}</div>;
}
