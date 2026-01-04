import Navbar from "@/modules/home/ui/components/navbar";
import React from "react";

interface Props {
  children: React.ReactNode;
}

const layout = ({ children }: Props) => {
  return (
    <main className="flex flex-col min-h-screen max-h-screen ">
      <Navbar />

      <div className="flex-1 flex flex-col px-4 pb-4">{children}</div>
    </main>
  );
};

export default layout;
