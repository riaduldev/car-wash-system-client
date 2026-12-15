import type { Metadata } from "next";
import LoginForm from "@/components/auth/LoginForm";

export const metadata: Metadata = {
  title: "Log in — Car Wash",
  description: "Log in to your Car Wash account to book and manage your washes.",
};

export default function LoginPage() {
  return <LoginForm />;
}
