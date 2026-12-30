import {
  useQuery,
} from "@tanstack/react-query";
import axios from "axios";

import {
  dealService,
} from "@/services/deal.service";

export function useDeal(
  dealId: string,
) {

  return useQuery({

    queryKey: [
      "deal",
      dealId,
    ],

    enabled:
      !!dealId,

    queryFn: () =>
      dealService.getDeal(
        dealId,
      ),

    // Do not hammer the API for permanent 4xx responses such as a stale ID or
    // a deal outside the current user's assignment. Retry a transient failure
    // at most once.
    retry: (failureCount, error) => {
      if (axios.isAxiosError(error) && error.response) {
        return error.response.status >= 500 && failureCount < 1;
      }
      return failureCount < 1;
    },

  });

}
