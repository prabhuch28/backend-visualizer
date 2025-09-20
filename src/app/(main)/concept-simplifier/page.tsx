"use client";

import { useState, useTransition } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { BrainCircuit, Loader, Sparkles, User } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { handleSimplifyConcept } from '@/lib/actions';
import type { SimplifyConceptOutput } from '@/ai/flows/simplify-backend-concepts';

const formSchema = z.object({
  concept: z.string().min(10, { message: "Please enter a concept to simplify (min. 10 characters)." }),
  userLevel: z.enum(["beginner", "intermediate", "advanced"], { required_error: "Please select your understanding level." }),
});

export default function ConceptSimplifierPage() {
  const { toast } = useToast();
  const [isPending, startTransition] = useTransition();
  const [result, setResult] = useState<SimplifyConceptOutput | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      concept: "",
      userLevel: undefined,
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    setResult(null);
    startTransition(async () => {
      const { data, error } = await handleSimplifyConcept(values);
      if (error) {
        toast({
          variant: 'destructive',
          title: 'Error simplifying concept',
          description: error,
        });
      } else {
        setResult(data);
      }
    });
  }

  return (
    <div className="container mx-auto max-w-3xl py-12 px-4 md:px-6">
      <div className="space-y-4 text-center mb-12">
        <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl">
          Concept Simplifier
        </h1>
        <p className="text-muted-foreground md:text-xl">
          Let AI break down complex backend topics for you.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Enter a Concept</CardTitle>
          <CardDescription>
            Provide a backend concept and your understanding level.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="concept"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Backend Concept</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., 'Explain database indexing and how it improves query performance.'"
                        className="min-h-[100px]"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="userLevel"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Your Level</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select your understanding level" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="beginner">Beginner</SelectItem>
                        <SelectItem value="intermediate">Intermediate</SelectItem>
                        <SelectItem value="advanced">Advanced</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isPending} className="w-full">
                {isPending ? (
                  <><Loader className="mr-2 h-4 w-4 animate-spin" /> Simplifying...</>
                ) : (
                  <><Sparkles className="mr-2 h-4 w-4" /> Simplify Concept</>
                )}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      {isPending && (
         <Card className="mt-8">
            <CardHeader className="flex flex-row items-center gap-3">
                <BrainCircuit className="h-8 w-8 text-primary" />
                <CardTitle className="font-headline">AI is thinking...</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="h-4 w-full animate-pulse rounded-md bg-muted"></div>
                <div className="h-4 w-5/6 animate-pulse rounded-md bg-muted"></div>
                <div className="h-4 w-full animate-pulse rounded-md bg-muted"></div>
            </CardContent>
        </Card>
      )}

      {result && (
        <Card className="mt-8 animate-in fade-in-50 duration-500">
            <CardHeader className="flex flex-row items-center gap-3">
                <BrainCircuit className="h-8 w-8 text-primary" />
                <CardTitle className="font-headline">Simplified Explanation</CardTitle>
            </CardHeader>
            <CardContent>
                <p className="whitespace-pre-wrap leading-relaxed">{result.simplifiedExplanation}</p>
            </CardContent>
        </Card>
      )}
    </div>
  );
}
