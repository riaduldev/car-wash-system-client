import { apiFetch } from "./client";

/** A car wash service stored in the `services` collection. */
export type Service = {
  _id: string;
  name: string;
  branch: string;
  image?: string;
  description: string;
  price: number;
  duration: number;
  features: string[];
  slots?: string[];
  /** Better Auth user id of the manager who created it. */
  createdBy: string;
  createdAt?: string;
  updatedAt?: string;
};

/** What POST /services returns (the MongoDB insertOne result). */
export type CreateServiceResult = {
  acknowledged: boolean;
  insertedId: string;
};

/** GET /services - all services (public endpoint). */
export function getServices(): Promise<Service[]> {
  return apiFetch<Service[]>("/services");
}
