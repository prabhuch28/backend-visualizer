import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, Database, KeyRound, Network, Server } from "lucide-react";
import Link from "next/link";

const tutorialCategories = [
    {
      slug: 'apis',
      title: "APIs",
      description: "Learn how services communicate.",
      icon: Network,
    },
    {
      slug: 'authentication',
      title: "Authentication",
      description: "Understand user verification flows.",
      icon: KeyRound,
    },
    {
      slug: 'databases',
      title: "Databases",
      description: "Explore data storage and retrieval.",
      icon: Database,
    },
    {
      slug: 'servers',
      title: "Servers & Runtimes",
      description: "See how backend code executes.",
      icon: Server,
    },
];

export default function TutorialsPage() {
  return (
    <div className="container mx-auto max-w-5xl py-12 px-4 md:px-6">
      <div className="space-y-4 text-center mb-12">
        <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl">
          Visual Tutorials
        </h1>
        <p className="text-muted-foreground md:text-xl">
          Step-by-step animated tutorials on core backend concepts.
        </p>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-2">
        {tutorialCategories.map((category) => (
          <Link key={category.slug} href={`/tutorials/${category.slug}`} className="block">
            <Card className="h-full transform transition-transform duration-300 hover:scale-105 hover:shadow-xl">
              <CardHeader className="flex flex-row items-center gap-4">
                <div className="rounded-full bg-primary/10 p-4">
                    <category.icon className="h-8 w-8 text-primary" />
                </div>
                <div>
                    <CardTitle className="font-headline text-2xl">{category.title}</CardTitle>
                    <CardDescription>{category.description}</CardDescription>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-end text-sm font-medium text-primary">
                  Start Learning <ArrowRight className="ml-2 h-4 w-4" />
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
