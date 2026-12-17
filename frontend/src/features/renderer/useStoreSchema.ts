import { useEffect, useState } from "react";
import type { StoreSchema } from "./types";

interface UseStoreSchemaResult {
  schema: StoreSchema | null;
  loading: boolean;
  error: string | null;
}

interface StoreSchemaState {
  storeId: string;
  schema: StoreSchema | null;
  error: string | null;
}

async function fetchSchema(storeId: string): Promise<StoreSchema> {
  const sample = await import("./sample-schema.json");
  const data = sample.default as StoreSchema;

  if (data.storeId !== storeId) {
    console.warn(
      `[renderer] Requested storeId "${storeId}" doesn't match sample data's "${data.storeId}" — using sample anyway (backend not wired up).`,
    );
  }

  return data;
}

export function useStoreSchema(storeId: string): UseStoreSchemaResult {
  const [state, setState] = useState<StoreSchemaState>({
    storeId,
    schema: null,
    error: null,
  });

  useEffect(() => {
    let cancelled = false;

    fetchSchema(storeId)
      .then((data) => {
        if (!cancelled) {
          setState({ storeId, schema: data, error: null });
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setState({
            storeId,
            schema: null,
            error: err instanceof Error ? err.message : "Failed to load store schema",
          });
        }
      });

    return () => {
      cancelled = true;
    };
  }, [storeId]);

  const isStale = state.storeId !== storeId;
  const loading = isStale || (state.schema === null && state.error === null);

  return {
    schema: isStale ? null : state.schema,
    loading,
    error: isStale ? null : state.error,
  };
}
