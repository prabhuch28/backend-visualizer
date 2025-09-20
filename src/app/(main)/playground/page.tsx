import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { ArrowRight, Database, GripVertical, KeyRound, Mail, Network } from "lucide-react";

const draggableComponents = [
  { name: "API Endpoint", icon: Network },
  { name: "Database Query", icon: Database },
  { name: "Auth Middleware", icon: KeyRound },
  { name: "Email Service", icon: Mail },
];

export default function PlaygroundPage() {
  return (
    <div className="flex h-[calc(100vh-4rem)] flex-col">
      <header className="border-b p-4">
        <h1 className="font-headline text-2xl font-bold">Interactive Playground</h1>
        <p className="text-sm text-muted-foreground">
          Build and visualize backend flows by dragging components onto the canvas.
        </p>
      </header>
      <div className="flex-1 grid md:grid-cols-[300px_1fr] overflow-hidden">
        <aside className="border-r">
          <ScrollArea className="h-full p-4">
            <h2 className="font-headline text-lg font-semibold mb-4">Components</h2>
            <div className="space-y-4">
              {draggableComponents.map((component) => (
                <Card key={component.name} className="cursor-grab transition-shadow hover:shadow-md active:cursor-grabbing">
                  <CardContent className="p-3 flex items-center gap-3">
                    <GripVertical className="h-5 w-5 text-muted-foreground" />
                    <component.icon className="h-5 w-5 text-primary" />
                    <span className="text-sm font-medium">{component.name}</span>
                  </CardContent>
                </Card>
              ))}
            </div>
          </ScrollArea>
        </aside>
        <main className="flex-1 bg-background/50 p-6 overflow-auto">
          <div className="mx-auto max-w-4xl h-full flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-muted-foreground/30 p-8 text-center">
            <h2 className="font-headline text-xl font-semibold">Build Your Backend Flow</h2>
            <p className="text-muted-foreground">Drag components from the sidebar to start.</p>
            <div className="mt-8 flex items-center justify-center gap-4 text-muted-foreground">
              <div className="flex flex-col items-center gap-2">
                <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-dashed">
                  <Network className="h-8 w-8" />
                </div>
                <span className="text-sm">Request</span>
              </div>
              <ArrowRight className="h-8 w-8" />
              <div className="flex flex-col items-center gap-2">
                <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-dashed">
                  <Database className="h-8 w-8" />
                </div>
                <span className="text-sm">Database</span>
              </div>
              <ArrowRight className="h-8 w-8" />
              <div className="flex flex-col items-center gap-2">
                <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-dashed">
                  <Network className="h-8 w-8" />
                </div>
                <span className="text-sm">Response</span>
              </div>
            </div>
            <p className="mt-8 text-xs text-muted-foreground/80">This is a static representation. Drag and drop functionality is for demonstration purposes.</p>
          </div>
        </main>
      </div>
    </div>
  );
}
