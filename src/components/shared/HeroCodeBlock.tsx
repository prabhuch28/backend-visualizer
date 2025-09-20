import { CodeXml, GitBranch, Database, ShieldCheck } from 'lucide-react';

const HeroCodeBlock = () => {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-lg lg:order-last" aria-hidden="true">
        <div className="absolute inset-0 -skew-y-3 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/50 shadow-2xl transform-gpu"></div>
        <div className="relative h-full w-full rounded-2xl border bg-card/60 p-6 backdrop-blur-sm">
            <div className="flex justify-between items-center mb-4">
                <div className="flex space-x-2">
                    <span className="h-3.5 w-3.5 rounded-full bg-red-500"></span>
                    <span className="h-3.5 w-3.5 rounded-full bg-yellow-500"></span>
                    <span className="h-3.5 w-3.5 rounded-full bg-green-500"></span>
                </div>
                <div className="bg-muted px-3 py-1 rounded-md text-xs text-muted-foreground">/api/v1/data</div>
            </div>
            <div className="space-y-3">
                <div className="h-6 rounded-md bg-muted/80 animate-pulse w-3/4"></div>
                <div className="h-6 rounded-md bg-muted/60 animate-pulse w-1/2"></div>
                <div className="h-12 rounded-md bg-muted/50 animate-pulse w-full"></div>
                <div className="h-6 rounded-md bg-muted/70 animate-pulse w-5/6"></div>
                <div className="h-6 rounded-md bg-muted/40 animate-pulse w-2/3"></div>
            </div>
            <div className="absolute bottom-6 right-6 flex space-x-4">
                <CodeXml className="h-7 w-7 text-primary/70" />
                <GitBranch className="h-7 w-7 text-accent/70" />
                <Database className="h-7 w-7 text-green-500/70" />
                <ShieldCheck className="h-7 w-7 text-red-500/70" />
            </div>
        </div>
    </div>
  );
};

export default HeroCodeBlock;
