import type { Metadata } from "next";
import RegisterForm from "@/components/auth/RegisterForm";

export const metadata: Metadata = {
  title: "Create account — Car Wash",
  description: "Create a Car Wash account to book services and track appointments.",
};

export default function RegisterPage() {
  return <RegisterForm />;
}
