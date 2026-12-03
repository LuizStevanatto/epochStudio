"use client";
import { useEffect } from "react";
import { startScrollEngine } from "@/lib/scrollEngine";

export function useScrollEngine() {
  useEffect(() => startScrollEngine(), []);
}

export function ScrollEngine() {
  useScrollEngine();
  return null;
}
