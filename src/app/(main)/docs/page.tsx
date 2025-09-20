import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const docsContent = [
    {
      title: "What are APIs?",
      content: "An Application Programming Interface (API) is a set of definitions and protocols for building and integrating application software. It's the contract that allows one piece of software to interact with another. In web development, APIs often refer to the way a client application (like a web browser) communicates with a server.",
    },
    {
      title: "Understanding REST",
      content: "Representational State Transfer (REST) is an architectural style for designing networked applications. It relies on a stateless, client-server communication protocol, almost always HTTP. RESTful APIs use HTTP methods (GET, POST, PUT, DELETE) to perform operations (CRUD - Create, Read, Update, Delete) on resources.",
    },
    {
      title: "How does Authentication work?",
      content: "Authentication is the process of verifying the identity of a user or service. Common methods include session-based authentication (where a user's state is stored on the server), token-based authentication (like JSON Web Tokens - JWT), and OAuth for third-party authorization.",
    },
    {
      title: "Databases: SQL vs. NoSQL",
      content: "SQL databases (like PostgreSQL, MySQL) are relational, storing data in tables with a predefined schema. They are excellent for structured data and complex queries. NoSQL databases (like MongoDB, Redis) are non-relational and come in various types (document, key-value, etc.), offering flexibility and scalability for unstructured or rapidly changing data.",
    },
    {
        title: "What is a Server Runtime?",
        content: "A server runtime is the environment in which your server-side code is executed. For JavaScript, a popular runtime is Node.js, which allows you to run JavaScript outside of a web browser. Other languages have their own runtimes and frameworks, like Django/Flask for Python or Spring Boot for Java.",
    },
    {
        title: "Caching Strategies",
        content: "Caching is the process of storing copies of files or data in a temporary storage location so that they can be accessed more quickly. Common strategies include in-memory caches (like Redis or Memcached) for speed, and distributed caches that span multiple servers for scalability. Caching can significantly reduce latency and database load.",
    },
    {
        title: "Message Queues",
        content: "A message queue is a form of asynchronous service-to-service communication used in serverless and microservices architectures. Messages are stored on the queue until they are processed and deleted. This pattern helps decouple services, so if one service is down, the other can continue to send messages to the queue without interruption.",
    },
    {
        title: "GraphQL: An Alternative to REST",
        content: "GraphQL is a query language for APIs and a runtime for fulfilling those queries with your existing data. It gives clients the power to ask for exactly what they need and nothing more, making it more efficient than traditional REST APIs where the server defines the data in each response.",
    },
    {
        title: "Containerization with Docker",
        content: "Containerization is the packaging of software code with all its necessary components like libraries, frameworks, and other dependencies into a single lightweight executable—called a container—that can be run in any environment. Docker is the most popular tool for creating and running containers, ensuring consistency across development, testing, and production environments.",
    }
];

export default function DocsPage() {
  return (
    <div className="container mx-auto max-w-4xl py-12 px-4 md:px-6">
      <div className="space-y-4 text-center mb-12">
        <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl">
          Documentation
        </h1>
        <p className="text-muted-foreground md:text-xl">
          A comprehensive guide to backend development concepts.
        </p>
      </div>

      <Accordion type="single" collapsible className="w-full">
        {docsContent.map((doc, index) => (
            <AccordionItem value={`item-${index}`} key={index}>
                <AccordionTrigger className="font-headline text-xl text-left hover:no-underline">
                    {doc.title}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                    {doc.content}
                </AccordionContent>
            </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
