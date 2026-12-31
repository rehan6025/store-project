import { useEffect, useState } from "react";
import { fetchActiveConfig, fetchActiveConfigBySlug } from "@/features/builder/api/storeConfigApi";
import { getApiErrorMessage } from "@/lib/apiError";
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

async function fetchSchema(storeIdOrSlug: string): Promise<StoreSchema> {
  if (/^\d+$/.test(storeIdOrSlug)) {
    return fetchActiveConfig(Number(storeIdOrSlug));
  }
  return fetchActiveConfigBySlug(storeIdOrSlug);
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
            error: getApiErrorMessage(err, "Failed to load store schema"),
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
