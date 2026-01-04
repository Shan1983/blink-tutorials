import React from "react";

const AuthLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="relative flex min-h-svh flex-col items-center justify-center p-6 md:p-10 overflow-hidden">
      <div className="relative z-10 w-full max-w-sm md:max-w-2xl">
        {children}
      </div>
    </div>
  );
};

export default AuthLayout;
