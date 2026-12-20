import { createAuthClient } from "better-auth/react";
import { inferAdditionalFields, jwtClient } from "better-auth/client/plugins";
// Type-only import: gives us the server config's types WITHOUT pulling
// server code (MongoDB client, secrets) into the browser bundle.
import type { auth } from "./auth";

export const authClient = createAuthClient({
  plugins: [inferAdditionalFields<typeof auth>(),jwtClient()],
});

export const { signIn, signUp, useSession } = authClient;
