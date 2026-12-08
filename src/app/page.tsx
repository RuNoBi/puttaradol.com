import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Experience } from "@/components/sections/Experience";
import { Glance } from "@/components/sections/Glance";
import { Hero } from "@/components/sections/Hero";
import { Pipeline } from "@/components/sections/Pipeline";
import { Showroom } from "@/components/sections/Showroom";
import { Metrics } from "@/components/sections/Metrics";
import { Stack } from "@/components/sections/Stack";
import { projects } from "@/content/projects";
import { getPipelineStatus } from "@/lib/pipeline-status";

export default async function Home() {
  const status = await getPipelineStatus();
  return (
    <>
      <Hero />
      <Glance />
      <div id="work">
        <Showroom projects={projects} status={status} />
      </div>
      <Experience />
      <Metrics />
      <About />
      <Pipeline />
      <Stack />
      <Contact />
    </>
  );
}
