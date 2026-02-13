import { Projects } from "@/components/Projects";
import { Socials } from "@/components/Socials";
import Image from "next/image";

export default function Home() {
  return (
   <div className="min-h-screen mt-5">
    <div className="mt-15">
        <h1 className="font-bold text-2xl">Hitesh Meshram</h1>
        <p className="text-neutral-500">Full-stack developer building products that look great and scale well.</p>
    </div>
    <Socials/>
    
    <div className="mt-10">
      <h1 className="font-medium">ABOUT</h1>
      <p className="text-neutral-500 max-w-2xl mt-2">
        I'm a full-stack developer focused on crafting elegant user experiences and reliable backend systems. With expertise in Next.js, React, TypeScript, and backend services, I ship end-to-end features from idea to production.
        <br/>
        I enjoy solving complex problems across UI, APIs, and infrastructure, and I care deeply about performance, DX, and product polish. I'm also an AI engineer, building in the AI and DeFi space with a strong focus on real-world impact.
      </p>
    </div>
    <Projects />
    <div className="my-10">
      <h1 className="font-medium">CONTACT</h1>
      <p className="text-neutral-500 max-w-2xl mt-2 ">Want to build something together? Hit me up on Email or X. Let's create something that doesn't end up in the GitHub graveyard.</p>
    </div>
   </div>
  );
}
