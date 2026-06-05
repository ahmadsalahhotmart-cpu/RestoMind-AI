"use client";

import { useContext } from "react";

import { DirectionContext } from "@/components/providers/direction-provider";

export function useDirection() {
  const context = useContext(DirectionContext);

  if (!context) {
    throw new Error("useDirection must be used within a DirectionProvider");
  }

  return context;
}
