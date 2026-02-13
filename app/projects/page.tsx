import { Projects } from "@/components/Projects";

export default function projects () {
    return <div className="mt-10">
        <h1 className="font-bold text-2xl mt-5">Projects</h1>
        <p className="mt-4 font-sm text-neutral-400 max-w-2xl">I'm a passiionate software developer dedicated to crafting elegant solutions for complex problems. With expertise in fullstack development.I enjoy building user-centric applications that make a difference</p>
        <Projects extraTitle="Things I've built, shipped, and sometimes abandoned."/>
    </div>
}