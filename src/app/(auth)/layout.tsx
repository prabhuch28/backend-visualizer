import Link from 'next/link';
import { BrainCircuit } from 'lucide-react';

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <div className="absolute top-4 left-4">
        <Link
          href="/"
          className="flex items-center gap-2 text-lg font-semibold"
        >
          <BrainCircuit className="h-7 w-7 text-primary" />
          <span className="font-headline text-xl font-bold">BackEndVis</span>
        </Link>
      </div>
      {children}
    </div>
  );
}
