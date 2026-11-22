"use client";

import NeuralCanvas from "@/components/neural/NeuralCanvas";
import { LOGO_SHAPES } from "@/components/neural/shapes";

/**
 * The Synapse Digital emblem rebuilt from dots ("neurons") in WebGL.
 * Reacts to the cursor, and runs an idle choreography when left alone.
 * See components/neural/engine.ts for the simulation.
 */
export default function NeuralLogo({
  className,
  startDelay = 0,
  onFirstInteraction,
}: {
  className?: string;
  startDelay?: number;
  onFirstInteraction?: () => void;
}) {
  return (
    <NeuralCanvas
      shapes={LOGO_SHAPES}
      label="Synapse Digital emblem made of connected dots"
      className={className}
      startDelay={startDelay}
      onFirstInteraction={onFirstInteraction}
      idle
    />
  );
}
