import { createClient } from "../generated";

export const api = createClient({
  openApi: {
    BASE: "/api",
  },
});
