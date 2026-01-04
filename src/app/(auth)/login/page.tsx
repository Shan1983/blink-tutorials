import { LoginForm } from "@/components/common/login-form";
import { requireUnAuth } from "@/lib/auth-utils";
import React from "react";

const LoginPage = async () => {
  await requireUnAuth();
  return <LoginForm />;
};

export default LoginPage;
