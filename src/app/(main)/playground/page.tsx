
"use client";

import { useState } from 'react';
import { DragDropContext, Droppable, Draggable, DropResult } from 'react-beautiful-dnd';
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, GripVertical, Trash2 } from "lucide-react";
import { Button } from '@/components/ui/button';
import { PlaygroundSidebar } from '@/components/shared/playground-sidebar';

import {
  API_ENDPOINT,
  AUTH_MIDDLEWARE,
  CACHE,
  DATABASE_QUERY,
  EMAIL_SERVICE,
  FILE_STORAGE,
  LOGGER,
  SCHEDULED_TASK,
  type PlaygroundComponent
} from '@/lib/playground-components';


const PlaygroundPage = () => {
  const [canvasComponents, setCanvasComponents] = useState<PlaygroundComponent[]>([]);
  const initialComponents = [API_ENDPOINT, DATABASE_QUERY, AUTH_MIDDLEWARE, EMAIL_SERVICE, LOGGER, FILE_STORAGE, CACHE, SCHEDULED_TASK];


  const onDragEnd = (result: DropResult) => {
    const { source, destination } = result;

    if (!destination) {
      return;
    }

    if (source.droppableId === 'components' && destination.droppableId === 'canvas') {
      const item = initialComponents[source.index];
      const newComponent = {
        ...item,
        instanceId: `${item.id}-${new Date().getTime()}`
      };

      const newItems = Array.from(canvasComponents);
      newItems.splice(destination.index, 0, newComponent);
      setCanvasComponents(newItems);

    } else if (source.droppableId === 'canvas' && destination.droppableId === 'canvas') {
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
    <DragDropContext onDragEnd={onDragEnd}>
      <div className="flex h-[calc(100vh-4rem)] flex-col md:flex-row-reverse">
        <main className="flex-1 bg-background/50 p-4 md:p-6 overflow-auto">
             <Droppable droppableId="canvas">
              {(provided, snapshot) => (
                <div
                    ref={provided.innerRef}
                    {...provided.droppableProps}
                    className={`mx-auto max-w-4xl min-h-full flex flex-col items-center rounded-xl border-2 border-dashed p-4 md:p-8 text-center transition-colors ${snapshot.isDraggingOver ? 'border-primary bg-primary/10' : 'border-muted-foreground/30'}`}
                >
                    {canvasComponents.length === 0 ? (
                         <div className="flex flex-col items-center justify-center h-full text-center p-4">
                            <h2 className="font-headline text-lg md:text-xl font-semibold">Build Your Backend Flow</h2>
                            <p className="text-muted-foreground text-sm md:text-base">Drag components from the sidebar to start.</p>
                         </div>
                    ) : (
                        <div className="w-full">
                            {canvasComponents.map((component, index) => (
                                <Draggable key={component.instanceId} draggableId={component.instanceId} index={index}>
                                    {(provided) => (
                                         <div ref={provided.innerRef} {...provided.draggableProps} {...provided.dragHandleProps}>
                                            <div className="flex flex-col items-center">
                                                <Card className="w-full max-w-md mx-auto relative group">
                                                    <CardContent className="p-3 md:p-4 flex items-center gap-3 md:gap-4">
                                                        <GripVertical className="h-5 w-5 text-muted-foreground" />
                                                        <component.icon className="h-5 w-5 md:h-6 md:w-6 text-primary" />
                                                        <span className="text-sm md:text-lg font-medium">{component.name}</span>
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
                                                    <div className="flex justify-center my-2 md:my-4">
                                                        <ArrowRight className="h-6 w-6 md:h-8 md:w-8 text-muted-foreground/50" />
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
        <PlaygroundSidebar 
            initialComponents={initialComponents} 
            clearCanvas={clearCanvas} 
            isCanvasEmpty={canvasComponents.length === 0}
        />
      </div>
    </DragDropContext>
  );
}

export default PlaygroundPage;
