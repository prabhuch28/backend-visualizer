"use client";

import { useState, useTransition } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Loader, Sparkles, Waypoints } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { handleGenerateApiDiagram } from '@/lib/actions';
import type { GenerateApiDiagramOutput } from '@/ai/flows/generate-api-diagram';

const formSchema = z.object({
  code: z.string().min(20, { message: "Please enter some code to visualize (min. 20 characters)." }),
  language: z.string({ required_error: "Please select a language." }),
});

export default function ApiVisualizerPage() {
  const { toast } = useToast();
  const [isPending, startTransition] = useTransition();
  const [result, setResult] = useState<GenerateApiDiagramOutput | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      code: "",
      language: undefined,
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    setResult(null);
    startTransition(async () => {
      const { data, error } = await handleGenerateApiDiagram(values);
      if (error) {
        toast({
          variant: 'destructive',
          title: 'Error generating diagram',
          description: error,
        });
      } else {
        setResult(data);
      }
    });
  }

  return (
    <div className="container mx-auto max-w-7xl py-12 px-4 md:px-6">
      <div className="space-y-4 text-center mb-12">
        <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl">
          Code Flow Visualizer
        </h1>
        <p className="text-muted-foreground md:text-xl max-w-3xl mx-auto">
          Paste your backend code to generate a symbolic diagram of its execution flow.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <div>
          <Card>
            <CardHeader>
                <CardTitle className="font-headline">Input Your Code</CardTitle>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <FormField
                    control={form.control}
                    name="language"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Language</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select a programming language" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="javascript">JavaScript (Express, Next.js)</SelectItem>
                            <SelectItem value="python">Python (Flask, Django)</SelectItem>
                            <SelectItem value="java">Java (Spring Boot)</SelectItem>
                            <SelectItem value="go">Go (net/http)</SelectItem>
                            <SelectItem value="rust">Rust (actix-web, axum)</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="code"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Code</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Paste your API route definitions here..."
                            className="min-h-[300px] font-mono text-xs"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="submit" disabled={isPending} className="w-full">
                    {isPending ? (
                      <><Loader className="mr-2 h-4 w-4 animate-spin" /> Visualizing...</>
                    ) : (
                      <><Sparkles className="mr-2 h-4 w-4" /> Visualize Flow</>
                    )}
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-8">
            {(isPending || !result) && (
                <Card className="min-h-[500px] flex flex-col justify-center items-center text-center p-8 border-dashed">
                    {isPending ? (
                        <>
                            <Loader className="h-16 w-16 animate-spin text-primary" />
                            <p className="mt-4 text-muted-foreground">Generating diagram...</p>
                        </>
                    ) : (
                        <>
                            <Waypoints className="h-16 w-16 text-muted-foreground/50" />
                            <h3 className="mt-4 font-headline text-xl font-semibold">Code Flow Diagram</h3>
                            <p className="mt-2 text-muted-foreground">Your code flow diagram will appear here.</p>
                        </>
                    )}
                </Card>
            )}

            {result && (
              <div className="space-y-6">
                <Card className="animate-in fade-in-50 duration-500">
                    <CardHeader className="flex flex-row items-center gap-3 space-y-0">
                        <Waypoints className="h-6 w-6 text-primary" />
                        <CardTitle className="font-headline">Code Flow Diagram</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="bg-muted rounded-lg p-4">
                            <pre className="text-sm text-foreground whitespace-pre-wrap font-mono">
                                {result.diagram}
                            </pre>
                        </div>
                    </CardContent>
                </Card>
              </div>
            )}
        </div>
      </div>
    </div>
  );
}
