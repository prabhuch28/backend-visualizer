import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, CheckCircle, Circle } from "lucide-react";
import Image from 'next/image';

const tutorialData: { [key: string]: any } = {
    apis: {
        title: "Introduction to REST APIs",
        description: "Learn how clients and servers communicate using the REST architectural style.",
        steps: [
            { title: "What is an API?", content: "An API (Application Programming Interface) is a set of rules that allows different software applications to communicate with each other. It defines the methods and data formats that applications can use to request and exchange information.", image: "https://picsum.photos/seed/api-step1/600/400", imageHint: "abstract interface" },
            { title: "The Client-Server Model", content: "Communication happens between a client (who requests data) and a server (who provides data). The client sends a request, and the server sends back a response.", image: "https://picsum.photos/seed/api-step2/600/400", imageHint: "network diagram" },
            { title: "HTTP Methods", content: "Requests use HTTP methods to indicate the desired action. Common methods are GET (retrieve data), POST (create data), PUT (update data), and DELETE (remove data).", image: "https://picsum.photos/seed/api-step3/600/400", imageHint: "code snippet" },
            { title: "Anatomy of a Request", content: "A request consists of a method, a URL (the endpoint), headers (metadata), and an optional body (data being sent).", image: "https://picsum.photos/seed/api-step4/600/400", imageHint: "data structure" },
            { title: "Understanding Responses", content: "The server's response includes a status code (e.g., 200 OK, 404 Not Found), headers, and a body (the requested data, usually in JSON format).", image: "https://picsum.photos/seed/api-step5/600/400", imageHint: "json data" },
        ]
    }
};

export default function TutorialDetailPage({ params }: { params: { slug: string } }) {
    const tutorial = tutorialData[params.slug] || { title: "Tutorial Not Found", description: "", steps: [] };

  return (
    <div className="container mx-auto max-w-4xl py-12 px-4 md:px-6">
        <div className="space-y-2 mb-8">
            <h1 className="font-headline text-4xl font-bold tracking-tighter">{tutorial.title}</h1>
            <p className="text-lg text-muted-foreground">{tutorial.description}</p>
        </div>
        
        <Card>
            <CardContent className="p-6">
                <Accordion type="single" collapsible defaultValue="item-0">
                    {tutorial.steps.map((step: any, index: number) => (
                        <AccordionItem value={`item-${index}`} key={index}>
                            <AccordionTrigger className="font-headline text-lg hover:no-underline">
                                <div className="flex items-center gap-4">
                                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground">
                                        {index + 1}
                                    </div>
                                    {step.title}
                                </div>
                            </AccordionTrigger>
                            <AccordionContent className="pl-16">
                                <div className="grid gap-6 md:grid-cols-2">
                                    <div className="space-y-4">
                                        <p className="text-muted-foreground leading-relaxed">{step.content}</p>
                                    </div>
                                    <Image
                                        src={step.image}
                                        alt={step.title}
                                        width={600}
                                        height={400}
                                        data-ai-hint={step.imageHint}
                                        className="rounded-lg object-cover shadow-lg"
                                    />
                                </div>
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
            </CardContent>
        </Card>

    </div>
  );
}
