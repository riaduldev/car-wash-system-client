import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";

const client = new MongoClient(process.env.MONGO_DB_URI as string);
const db = client.db("car-wash-system");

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
});
