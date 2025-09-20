"use client";

import { useState } from 'react';
import { DragDropContext, Droppable, Draggable, DropResult } from 'react-beautiful-dnd';
import { Card, CardContent } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { ArrowRight, Database, GripVertical, KeyRound, Mail, Network, Trash2, FileText, UploadCloud, Warehouse, Clock } from "lucide-react";
import { Button } from '@/components/ui/button';

const initialComponents = [
  { id: 'api', name: "API Endpoint", icon: Network },
  { id: 'db-query', name: "Database Query", icon: Database },
  { id: 'auth', name: "Auth Middleware", icon: KeyRound },
  { id: 'email', name: "Email Service", icon: Mail },
  { id: 'logger', name: "Logger", icon: FileText },
  { id: 'file-storage', name: "File Storage", icon: UploadCloud },
  { id: 'cache', name: "Cache", icon: Warehouse },
  { id: 'scheduled-task', name: "Scheduled Task", icon: Clock },
];

const PlaygroundPage = () => {
  const [canvasComponents, setCanvasComponents] = useState<{ id: string; name: string; icon: React.ElementType; instanceId: string }[]>([]);

  const onDragEnd = (result: DropResult) => {
    const { source, destination } = result;

    // Dropped outside the list
    if (!destination) {
      return;
    }

    if (source.droppableId === 'components' && destination.droppableId === 'canvas') {
      // Copying from components list to canvas
      const item = initialComponents[source.index];
      const newComponent = {
        ...item,
        instanceId: `${item.id}-${new Date().getTime()}` // Unique ID for each instance
      };

      const newItems = Array.from(canvasComponents);
      newItems.splice(destination.index, 0, newComponent);
      setCanvasComponents(newItems);

    } else if (source.droppableId === 'canvas' && destination.droppableId === 'canvas') {
        // Reordering within canvas
        const items = Array.from(canvasComponents);
        const [reorderedItem] = items.splice(source.index, 1);
        items.splice(destination.index, 0, reorderedItem);
        setCanvasComponents(items);
    }
  };
  
  const removeComponent = (instanceId: string) => {
    setCanvasComponents(canvasComponents.filter(c => c.instanceId !== instanceId));
  }

  const clearCanvas = () => {
    setCanvasComponents([]);
  }

  return (
    <DragDropContext onDragEnd={onDragEnd} enableCombine={true}>
      <div className="flex h-[calc(100vh-4rem)] flex-col">
        <header className="border-b p-4 flex justify-between items-center">
          <div>
            <h1 className="font-headline text-2xl font-bold">Interactive Playground</h1>
            <p className="text-sm text-muted-foreground">
              Build and visualize backend flows by dragging components onto the canvas.
            </p>
          </div>
          <Button variant="outline" onClick={clearCanvas} disabled={canvasComponents.length === 0}>
            <Trash2 className="mr-2 h-4 w-4" />
            Clear Canvas
          </Button>
        </header>
        <div className="flex-1 grid md:grid-cols-[300px_1fr] overflow-hidden">
          <Droppable droppableId="components" isDropDisabled={true}>
            {(provided) => (
              <aside className="border-r" ref={provided.innerRef} {...provided.droppableProps}>
                <ScrollArea className="h-full p-4">
                  <h2 className="font-headline text-lg font-semibold mb-4">Components</h2>
                  <div className="space-y-4">
                    {initialComponents.map((component, index) => (
                      <Draggable key={component.id} draggableId={component.id} index={index}>
                        {(provided) => (
                          <div
                            ref={provided.innerRef}
                            {...provided.draggableProps}
                            {...provided.dragHandleProps}
                          >
                            <Card className="cursor-grab transition-shadow hover:shadow-md active:cursor-grabbing">
                              <CardContent className="p-3 flex items-center gap-3">
                                <GripVertical className="h-5 w-5 text-muted-foreground" />
                                <component.icon className="h-5 w-5 text-primary" />
                                <span className="text-sm font-medium">{component.name}</span>
                              </CardContent>
                            </Card>
                          </div>
                        )}
                      </Draggable>
                    ))}
                  </div>
                   {provided.placeholder}
                </ScrollArea>
              </aside>
            )}
          </Droppable>
          <main className="flex-1 bg-background/50 p-6 overflow-auto">
             <Droppable droppableId="canvas">
              {(provided, snapshot) => (
                <div
                    ref={provided.innerRef}
                    {...provided.droppableProps}
                    className={`mx-auto max-w-4xl min-h-full flex flex-col items-center rounded-xl border-2 border-dashed p-8 text-center transition-colors ${snapshot.isDraggingOver ? 'border-primary bg-primary/10' : 'border-muted-foreground/30'}`}
                >
                    {canvasComponents.length === 0 ? (
                         <div className="flex flex-col items-center justify-center h-full">
                            <h2 className="font-headline text-xl font-semibold">Build Your Backend Flow</h2>
                            <p className="text-muted-foreground">Drag components from the sidebar to start.</p>
                         </div>
                    ) : (
                        <div className="w-full">
                            {canvasComponents.map((component, index) => (
                                <Draggable key={component.instanceId} draggableId={component.instanceId} index={index}>
                                    {(provided) => (
                                         <div ref={provided.innerRef} {...provided.draggableProps} {...provided.dragHandleProps}>
                                            <div className="flex flex-col items-center">
                                                <Card className="w-full max-w-md mx-auto relative group">
                                                    <CardContent className="p-4 flex items-center gap-4">
                                                        <GripVertical className="h-5 w-5 text-muted-foreground" />
                                                        <component.icon className="h-6 w-6 text-primary" />
                                                        <span className="text-lg font-medium">{component.name}</span>
                                                    </CardContent>
                                                    <Button 
                                                        variant="ghost" 
                                                        size="icon" 
                                                        className="absolute top-1/2 -translate-y-1/2 right-2 h-8 w-8 opacity-0 group-hover:opacity-100"
                                                        onClick={() => removeComponent(component.instanceId)}
                                                    >
                                                        <Trash2 className="h-4 w-4" />
                                                    </Button>
                                                </Card>
                                                {index < canvasComponents.length - 1 && (
                                                    <div className="flex justify-center my-4">
                                                        <ArrowRight className="h-8 w-8 text-muted-foreground/50" />
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    )}
                                </Draggable>
                            ))}
                        </div>
                    )}
                    {provided.placeholder}
                </div>
              )}
            </Droppable>
          </main>
        </div>
      </div>
    </DragDropContext>
  );
}

export default PlaygroundPage;
