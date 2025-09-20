
"use client";

import { useState, useTransition } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Loader, Sparkles, Wand2, BrainCircuit } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { handleVisualizeCodeStructure } from '@/lib/actions';
import type { VisualizeCodeStructureOutput } from '@/ai/flows/visualize-code-structure';

const formSchema = z.object({
  code: z.string().min(20, { message: "Please enter some code to analyze (min. 20 characters)." }),
  language: z.string({ required_error: "Please select a language." }),
  storyLanguage: z.string({ required_error: "Please select a story language." }),
});

const storyLanguages = [
    { value: 'English', label: 'English' },
    { value: 'Spanish', label: 'Spanish' },
    { value: 'French', label: 'French' },
    { value: 'German', label: 'German' },
    { value: 'Mandarin Chinese', label: 'Mandarin Chinese' },
    { value: 'Hindi', label: 'Hindi' },
    { value: 'Japanese', label: 'Japanese' },
    { value: 'Gujarati', label: 'Gujarati' },
    { value: 'Telugu', label: 'Telugu' },
    { value: 'Kannada', label: 'Kannada' },
];

export default function CodeVisualizerPage() {
  const { toast } = useToast();
  const [isPending, startTransition] = useTransition();
  const [result, setResult] = useState<VisualizeCodeStructureOutput | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      code: "",
      language: undefined,
      storyLanguage: 'English',
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    setResult(null);
    startTransition(async () => {
      const { data, error } = await handleVisualizeCodeStructure(values);
      if (error) {
        toast({
          variant: 'destructive',
          title: 'Error generating story',
          description: error,
        });
      } else {
        setResult(data);
      }
    });
  }

    return (
      <div className="container mx-auto max-w-4xl py-12 px-4 md:px-6">
        <div className="space-y-4 text-center mb-12">
          <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl">
            Code Story Generator
          </h1>
          <p className="text-muted-foreground md:text-xl max-w-3xl mx-auto">
            Paste your backend code and let AI explain it to you as a story in any language.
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
                          <FormLabel>Code Language</FormLabel>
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
                      name="storyLanguage"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Story Language</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select a story language" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {storyLanguages.map((lang) => (
                                <SelectItem key={lang.value} value={lang.value}>
                                    {lang.label}
                                </SelectItem>
                              ))}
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
                        <><Loader className="mr-2 h-4 w-4 animate-spin" /> Analyzing...</>
                      ) : (
                        <><Sparkles className="mr-2 h-4 w-4" /> Tell me a Story</>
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
                              <p className="mt-4 text-muted-foreground">Writing your code story...</p>
                          </>
                      ) : (
                          <>
                              <Wand2 className="h-16 w-16 text-muted-foreground/50" />
                              <h3 className="mt-4 font-headline text-xl font-semibold">Your Code Story</h3>
                              <p className="mt-2 text-muted-foreground">The explanation of your code will appear here.</p>
                          </>
                      )}
                  </Card>
              )}

              {result && (
                <Card className="animate-in fade-in-50 duration-500">
                    <CardHeader className="flex flex-row items-center gap-3">
                        <BrainCircuit className="h-8 w-8 text-primary" />
                        <CardTitle className="font-headline">The Story of Your Code</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="whitespace-pre-wrap leading-relaxed">{result.codeStory}</p>
                    </CardContent>
                </Card>
              )}
          </div>
        </div>
      </div>
    );
}
