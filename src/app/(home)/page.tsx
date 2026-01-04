import { StartForm } from "@/modules/home/ui/components/start-form";
import { BotIcon, SparklesIcon, WandSparklesIcon } from "lucide-react";
import React from "react";

const HomePage = () => {
  return (
    <div className="flex flex-col max-w-5xl mx-auto w-full">
      <section className="space-y-6 py-[16vh] 2xl:py-48">
        <div className="flex flex-col items-center">
          <WandSparklesIcon className="size-12 dark:text-sky-700 text-sky-400" />
        </div>
        <h1 className="text-4xl font-bold text-center">
          Documentation, without the hassle.
        </h1>
        <h2 className="text-3xl text-muted-foreground text-center flex items-center justify-center gap-2">
          tell us and let AI do the rest
        </h2>
        <div className="max-w-3xl mx-auto w-full">{<StartForm />}</div>
      </section>
      {/* <ProjectsList /> */}
    </div>
  );
};

export default HomePage;
