import Image from "next/image";
import React from "react";

const Loading = () => {
  return (
    <div className="w-full h-full flex items-center justify-center">
      <Image
        src="/logo.svg"
        alt="loading"
        width={50}
        height={50}
        className="animate-spin"
      />
    </div>
  );
};

export default Loading;
