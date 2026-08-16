"use client";

import { useMemo, useState, useTransition } from "react";
import {
  DndContext,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import { SortableContext, arrayMove, useSortable, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical } from "lucide-react";
import { Button } from "@/components/ui/button";
import { reorderPaintings } from "@/lib/actions/admin";
import { toast } from "sonner";

type Item = { id: string; title: string };

export function PaintingReorderList({ items, mode }: { items: Item[]; mode: "gallery" | "featured" }) {
  const [rows, setRows] = useState(items);
  const [pending, start] = useTransition();
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 6 } }));
  const ids = useMemo(() => rows.map((r) => r.id), [rows]);

  function onDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    setRows((current) => {
      const oldIndex = current.findIndex((i) => i.id === active.id);
      const newIndex = current.findIndex((i) => i.id === over.id);
      return arrayMove(current, oldIndex, newIndex);
    });
  }

  return (
    <div>
      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={onDragEnd}>
        <SortableContext items={ids} strategy={verticalListSortingStrategy}>
          <ol className="space-y-2">
            {rows.map((row, index) => (
              <SortableRow key={row.id} id={row.id} title={row.title} index={index} />
            ))}
          </ol>
        </SortableContext>
      </DndContext>
      <Button
        className="mt-6"
        disabled={pending}
        onClick={() =>
          start(async () => {
            const result = await reorderPaintings(
              rows.map((r) => r.id),
              mode,
            );
            if (result.error) toast.error(result.error);
            else toast.success("Gallery order saved.");
          })
        }
      >
        {pending ? "Saving…" : "Save order"}
      </Button>
    </div>
  );
}

function SortableRow({ id, title, index }: { id: string; title: string; index: number }) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id });
  return (
    <li
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition }}
      className="flex items-center gap-3 border bg-card px-3 py-3"
    >
      <button type="button" className="cursor-grab" aria-label={`Reorder ${title}`} {...attributes} {...listeners}>
        <GripVertical className="size-4" />
      </button>
      <span className="w-8 text-sm text-muted-foreground">{index + 1}</span>
      <span>{title}</span>
    </li>
  );
}
