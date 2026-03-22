import { useMutation } from "@tanstack/react-query";
import { businessApi } from "../api/businessApi";

export const useCreateShop = () => useMutation({ mutationFn: (payload) => businessApi.createShop(payload) });
