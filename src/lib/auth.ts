import { betterAuth } from "better-auth";
import { jwt } from "better-auth/plugins";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { BRANCHES } from "./branches";

const client = new MongoClient(process.env.MONGO_DB_URI as string);
const db = client.db("car-wash-system");

export { db };

export const auth = betterAuth({
  user: {
    additionalFields: {
      /**
       * One of "user", "branchManager" or "admin" (see src/lib/roles.ts).
       *
       * `input: false` means clients cannot self-assign a role: only
       * server-side code — or a direct DB update — may change it.
       */
      role: {
        type: ["user", "branchManager", "admin"],
        input: false,
        defaultValue: "user",
      },
      branch: {
        /**
         * One of the hardcoded branches (src/lib/branches.ts).
         *
         * Only branch managers have a branch, and it is assigned on the
         * server together with the role - `input: false` stops a client
         * from picking its own branch.
         */
        type: [...BRANCHES],
        input: false,
        required: false,
        defaultValue: null,
      },
    },
    // Allow users to change their own email from the profile page.
    // No mailer is configured, so unverified users can update directly.
    changeEmail: {
      enabled: true,
      updateEmailWithoutVerification: true,
    },
  },
  emailAndPassword: {
    enabled: true,
  },
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
    },
  },
  database: mongodbAdapter(db, {
    client,
  }),
  /**
   * JWT plugin: the Express API verifies these tokens (JWKS at
   * /api/auth/jwks). The default payload is the user object plus `sub`.
   */
  plugins: [jwt()],
  session: {
    cookieCache: {
      enabled: true,
      strategy: "jwt",
      // Better Auth expects SECONDS here. Keep it short: the cached
      // session also caches the role, so a long value hides role changes.
      maxAge: 5 * 60, // 5 minutes
    },
  },
});
