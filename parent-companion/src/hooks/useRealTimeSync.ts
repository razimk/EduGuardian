"use client";

import { useEffect } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { subscribe, notify, syncFromStorage } from "@/lib/mockApi";

export function useRealTimeSync() {
  const queryClient = useQueryClient();

  // In-process pub/sub: other components in the SAME tab call notify()
  useEffect(() => {
    const unsubscribe = subscribe(() => {
      queryClient.invalidateQueries();
    });
    return () => {
      unsubscribe();
    };
  }, [queryClient]);

  // Cross-tab sync via localStorage storage event
  useEffect(() => {
    const handleStorage = (e: StorageEvent) => {
      if (e.key?.startsWith("parent-companion:")) {
        syncFromStorage();
        notify();
      }
    };
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, [queryClient]);
}
