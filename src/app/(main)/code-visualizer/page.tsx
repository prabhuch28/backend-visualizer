"use client";

import { useState, useTransition } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Bug, Code, Cuboid, Lightbulb, Loader, Sparkles } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { handleVisualizeCode } from '@/lib/actions';
import type { VisualizeCodeStructureOutput } from '@/ai/flows/visualize-code-structure';
import { Separator } from '@/components/ui/separator';
import Image from 'next/image';

const formSchema = z.object({
  code: z.string().min(20, { message: "Please enter some code to visualize (min. 20 characters)." }),
  language: z.string({ required_error: "Please select a language." }),
});

export default function CodeVisualizerPage() {
  const { toast } = useToast();
  const [isPending, startTransition] = useTransition();
  const [result, setResult] = useState<VisualizeCodeStructureOutput | null>(null);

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
      const { data, error } = await handleVisualizeCode(values);
      if (error) {
        toast({
          variant: 'destructive',
          title: 'Error visualizing code',
          description: error,
        });
      } else {
        setResult(data);
      }
    });
  }
  
  const ResultCard = ({ icon: Icon, title, content }: { icon: React.ElementType, title: string, content: string | undefined }) => (
    <Card className="animate-in fade-in-50 duration-500">
        <CardHeader className="flex flex-row items-center gap-3 space-y-0">
            <Icon className="h-6 w-6 text-primary" />
            <CardTitle className="font-headline">{title}</CardTitle>
        </CardHeader>
        <CardContent>
            <p className="text-sm text-muted-foreground whitespace-pre-wrap">{content || "No " + title.toLowerCase() + " available."}</p>
        </CardContent>
    </Card>
  );

  return (
    <div className="container mx-auto max-w-7xl py-12 px-4 md:px-6">
      <div className="space-y-4 text-center mb-12">
        <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl">
          Code Visualizer
        </h1>
        <p className="text-muted-foreground md:text-xl max-w-3xl mx-auto">
          Paste your backend code to generate a 3D visualization, find bugs, and get improvement suggestions.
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
                            <SelectItem value="javascript">JavaScript</SelectItem>
                            <SelectItem value="python">Python</SelectItem>
                            <SelectItem value="java">Java</SelectItem>
                            <SelectItem value="go">Go</SelectItem>
                            <SelectItem value="rust">Rust</SelectItem>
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
                            placeholder="Paste your code here..."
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
                      <><Sparkles className="mr-2 h-4 w-4" /> Visualize Code</>
                    )}
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-8">
            {isPending && (
                <Card className="min-h-[500px] flex flex-col justify-center items-center">
                    <Loader className="h-16 w-16 animate-spin text-primary" />
                    <p className="mt-4 text-muted-foreground">Generating visualization...</p>
                </Card>
            )}

            {!isPending && !result && (
                <Card className="min-h-[500px] flex flex-col justify-center items-center text-center p-8 border-dashed">
                    <Cuboid className="h-16 w-16 text-muted-foreground/50" />
                    <h3 className="mt-4 font-headline text-xl font-semibold">Visualization Output</h3>
                    <p className="mt-2 text-muted-foreground">Your code visualization and suggestions will appear here.</p>
                </Card>
            )}

            {result && (
              <div className="space-y-6">
                <Card className="animate-in fade-in-50 duration-500">
                    <CardHeader className="flex flex-row items-center gap-3 space-y-0">
                        <Cuboid className="h-6 w-6 text-primary" />
                        <CardTitle className="font-headline">3D Visualization</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="aspect-video w-full bg-muted rounded-lg flex items-center justify-center p-4 relative">
                            {result.visualization ? (
                              <Image 
                                src={result.visualization}
                                alt="Code visualization"
                                fill
                                className="object-contain"
                              />
                            ) : (
                              <p className="text-center text-muted-foreground text-sm">
                                3D visualization would appear here.
                              </p>
                            )}
                        </div>
                    </CardContent>
                </Card>

                <ResultCard icon={Bug} title="Bug Suggestions" content={result.bugSuggestions} />
                <ResultCard icon={Lightbulb} title="Code Suggestions" content={result.codeSuggestions} />
              </div>
            )}
        </div>
      </div>
    </div>
  );
}
