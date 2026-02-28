import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type React from "react";
import { createContext, useContext, useEffect } from "react";
import type { Property } from "../backend.d";
import { useActor } from "../hooks/useActor";

interface PropertyContextValue {
  properties: Property[];
  isLoading: boolean;
  isError: boolean;
  refetch: () => void;
}

const PropertyContext = createContext<PropertyContextValue>({
  properties: [],
  isLoading: false,
  isError: false,
  refetch: () => {},
});

export function PropertyProvider({ children }: { children: React.ReactNode }) {
  const { actor, isFetching } = useActor();
  const queryClient = useQueryClient();

  // Seed properties on first load
  const seedMutation = useMutation({
    mutationFn: async () => {
      if (!actor) return;
      await actor.seedPropertiesIfEmpty();
    },
  });

  const {
    data: properties = [],
    isLoading,
    isError,
    refetch,
  } = useQuery<Property[]>({
    queryKey: ["properties"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllProperties();
    },
    enabled: !!actor && !isFetching,
  });

  // biome-ignore lint/correctness/useExhaustiveDependencies: seed once when actor is ready
  useEffect(() => {
    if (actor && !isFetching) {
      seedMutation.mutateAsync().then(() => {
        queryClient.invalidateQueries({ queryKey: ["properties"] });
      });
    }
  }, [actor, isFetching]);

  return (
    <PropertyContext.Provider
      value={{
        properties,
        isLoading: isLoading || isFetching,
        isError,
        refetch,
      }}
    >
      {children}
    </PropertyContext.Provider>
  );
}

export function useProperties() {
  return useContext(PropertyContext);
}
