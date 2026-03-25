import { useQuery } from "@tanstack/react-query";
import { reviewsData, bestListsData, comparisonsData, guidesData, hubsData } from "@/lib/data";

// Simulated data fetching hooks wrapping static data to satisfy TanStack Query architecture rules.
// In a real backend, these would hit /api/...

export function useReview(slug: string) {
  return useQuery({
    queryKey: ['review', slug],
    queryFn: async () => {
      if (!reviewsData[slug]) throw new Error("Not found");
      return reviewsData[slug];
    }
  });
}

export function useComparison(slug: string) {
  return useQuery({
    queryKey: ['comparison', slug],
    queryFn: async () => {
      if (!comparisonsData[slug]) throw new Error("Not found");
      return comparisonsData[slug];
    }
  });
}

export function useGuide(slug: string) {
  return useQuery({
    queryKey: ['guide', slug],
    queryFn: async () => {
      if (!guidesData[slug]) throw new Error("Not found");
      return guidesData[slug];
    }
  });
}

export function useBestList(slug: string) {
  return useQuery({
    queryKey: ['best-list', slug],
    queryFn: async () => {
      if (!bestListsData[slug]) throw new Error("Not found");
      return bestListsData[slug];
    }
  });
}

export function useHub(slug: string) {
  return useQuery({
    queryKey: ['hub', slug],
    queryFn: async () => {
      if (!hubsData[slug]) throw new Error("Not found");
      return hubsData[slug];
    }
  });
}
