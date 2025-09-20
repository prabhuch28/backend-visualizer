
"use client";

import { Draggable, Droppable } from "react-beautiful-dnd";
import { Card, CardContent } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { GripVertical, PanelLeft, Trash2 } from "lucide-react";
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import type { PlaygroundComponent } from "@/lib/playground-components";

type PlaygroundSidebarProps = {
    initialComponents: (Omit<PlaygroundComponent, "instanceId">)[];
    clearCanvas: () => void;
    isCanvasEmpty: boolean;
}

const ComponentList = ({ initialComponents }: { initialComponents: (Omit<PlaygroundComponent, "instanceId">)[] }) => (
    <Droppable droppableId="components" isDropDisabled={true}>
        {(provided) => (
            <div ref={provided.innerRef} {...provided.droppableProps}>
                <div className="space-y-3">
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
            </div>
        )}
    </Droppable>
);


export const PlaygroundSidebar = ({ initialComponents, clearCanvas, isCanvasEmpty }: PlaygroundSidebarProps) => {
    return (
        <>
            {/* Mobile Sidebar */}
            <header className="border-b p-3 flex justify-between items-center md:hidden">
                <div>
                    <h1 className="font-headline text-lg font-bold">Playground</h1>
                </div>
                <Sheet>
                    <SheetTrigger asChild>
                        <Button variant="outline" size="icon">
                            <PanelLeft className="h-5 w-5" />
                        </Button>
                    </SheetTrigger>
                    <SheetContent side="left" className="p-0">
                        <SheetHeader className="p-4 border-b text-left">
                            <SheetTitle className="font-headline">Components</SheetTitle>
                        </SheetHeader>
                        <ScrollArea className="h-full p-4">
                            <ComponentList initialComponents={initialComponents} />
                        </ScrollArea>
                        <div className="p-4 border-t">
                            <Button variant="outline" onClick={clearCanvas} disabled={isCanvasEmpty} className="w-full">
                                <Trash2 className="mr-2 h-4 w-4" />
                                Clear Canvas
                            </Button>
                        </div>
                    </SheetContent>
                </Sheet>
            </header>

            {/* Desktop Sidebar */}
            <aside className="hidden md:flex flex-col border-l w-[300px] h-full">
                <div className="p-4 border-b">
                    <h1 className="font-headline text-2xl font-bold">Playground</h1>
                    <p className="text-sm text-muted-foreground">
                        Drag components to build your flow.
                    </p>
                </div>
                <ScrollArea className="flex-1 p-4">
                    <h2 className="font-headline text-lg font-semibold mb-4">Components</h2>
                    <ComponentList initialComponents={initialComponents} />
                </ScrollArea>
                <div className="p-4 border-t">
                    <Button variant="outline" onClick={clearCanvas} disabled={isCanvasEmpty} className="w-full">
                        <Trash2 className="mr-2 h-4 w-4" />
                        Clear Canvas
                    </Button>
                </div>
            </aside>
        </>
    );
};
