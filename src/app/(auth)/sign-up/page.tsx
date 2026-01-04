import { RegisterForm } from "@/components/common/signup-form";
import { requireUnAuth } from "@/lib/auth-utils";
import React from "react";

const LoginPage = async () => {
  await requireUnAuth();
  return <RegisterForm />;
};

export default LoginPage;
