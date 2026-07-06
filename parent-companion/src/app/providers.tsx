"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";
import { SessionProvider } from "@/lib/session";
import { ThemeProvider } from "@/lib/theme";

import { useRealTimeSync } from "@/hooks/useRealTimeSync";

function SyncContainer({ children }: { children: React.ReactNode }) {
  useRealTimeSync();
  return <>{children}</>;
}

export function Providers({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 60 * 1000,
            retry: 1,
          },
        },
      })
  );

  return (
    <QueryClientProvider client={queryClient}>
      <SessionProvider>
        <ThemeProvider>
          <SyncContainer>{children}</SyncContainer>
        </ThemeProvider>
      </SessionProvider>
    </QueryClientProvider>
  );
}
