import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";

const Navbar = () => {
  return (
    <div className="p-4 flex items-center justify-between bg-background gap-x-4 dark:bg-background/20">
      <div className="w-full">
        <Link href="/" className="flex items-center gap-x-2">
          <Image src="/logo.svg" alt="logo" width={30} height={30} />
          <h2 className="font-semibold text-lg">Blink Tutorial</h2>
        </Link>
      </div>

      <div className="w-full justify-end flex gap-x-2">
        <Link href="/login" className="text-sm">
          <Button size="sm">Login</Button>
        </Link>
      </div>
    </div>
  );
};

export default Navbar;
