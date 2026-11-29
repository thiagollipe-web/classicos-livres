"use client";
import { useEffect } from "react";
import { withBase } from "@/lib/site";

export function SWRegister() {
  useEffect(() => {
    if ("serviceWorker" in navigator && process.env.NODE_ENV === "production") navigator.serviceWorker.register(withBase("/sw.js"));
  }, []);
  return null;
}
