export type RegisterValues = {
  name: string;
  image?: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
  agreeToTerms: boolean;
};

export type RegisterErrors = Partial<Record<keyof RegisterValues, string>>;
