"use client";

import { useEffect, useRef, useState } from "react";
import Logo from "@/components/Logo";
import { cn } from "@/lib/utils";
import { createNeuralScene, type NeuralController, type NeuralOptions, type ShapeSource } from "./engine";

interface NeuralCanvasProps extends Omit<NeuralOptions, "shapes" | "initialShape" | "onFirstInteraction"> {
  /** Must be a stable (module-level) array */
  shapes: ShapeSource[];
  /** Index of the shape to show; changing it morphs the dots */
  active?: number;
  className?: string;
  label: string;
  onFirstInteraction?: () => void;
}

/** React wrapper around the neural dot engine. Falls back to the static emblem without WebGL. */
export default function NeuralCanvas({
  shapes,
  active = 0,
  className,
  label,
  onFirstInteraction,
  count,
  startDelay,
  idle,
  fit,
}: NeuralCanvasProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const ctrl = useRef<NeuralController | null>(null);
  const activeRef = useRef(active);
  const cb = useRef(onFirstInteraction);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    cb.current = onFirstInteraction;
  }, [onFirstInteraction]);

  useEffect(() => {
    activeRef.current = active;
    ctrl.current?.setShape(active);
  }, [active]);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    let disposed = false;
    createNeuralScene(wrap, {
      shapes,
      count,
      startDelay,
      idle,
      fit,
      initialShape: activeRef.current,
      onFirstInteraction: () => cb.current?.(),
    })
      .then((c) => {
        if (disposed) return c?.dispose();
        if (!c) return setFailed(true);
        ctrl.current = c;
        // Catch up if `active` changed while loading
        c.setShape(activeRef.current);
        setReady(true);
      })
      .catch(() => !disposed && setFailed(true));
    return () => {
      disposed = true;
      ctrl.current?.dispose();
      ctrl.current = null;
    };
    // Engine is created once; shape changes go through setShape
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shapes]);

  if (failed) {
    return (
      <div className={cn("flex h-full w-full items-center justify-center", className)}>
        <Logo variant="emblem" className="h-1/3 max-h-48" sizes="480px" />
      </div>
    );
  }

  return (
    <div
      ref={wrapRef}
      role="img"
      aria-label={label}
      className={cn(
        "relative h-full w-full touch-pan-y transition-opacity duration-1000",
        ready ? "opacity-100" : "opacity-0",
        className
      )}
    />
  );
}
