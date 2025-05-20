"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect } from "react";

/**
 * Custom hook to update the URL search parameters.
 * @param param - The name of the parameter to update.
 * @param value - The value to set for the parameter. If empty, the parameter will be removed.
 */
export const useUpdateSearch = (
 param: string,
 value: string,
 setValue?: (value: string | null) => void
) => {
 const router = useRouter();
 const searchParams = useSearchParams();
 useEffect(() => {
  if (setValue && searchParams.get(param)) {
   setValue("hello");
  }
  const params = new URLSearchParams(searchParams.toString());
  if (value) {
   params.set(param, value);
  } else {
   params.delete(param);
  }
  router.push(`?${params.toString()}`);
  if (window.location.hash) {
   router.push(`${window.location.hash}`, { scroll: false });
  }
  // eslint-disable-next-line react-hooks/exhaustive-deps
 }, [value]);
};
