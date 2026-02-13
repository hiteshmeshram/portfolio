'use client'
import Image from "next/image"
import Link from "next/link"
import image from './public/profile.png'
import { useRouter } from "next/navigation"
import { Moon } from "lucide-react"

type HeaderItems = {
    title: string,
    href: string
}
export const Header = () => {
    const headerItems: HeaderItems[] = [
        {
            title: "Projects",
            href: "/projects"
        },{
            title: "Blog",
            href: "/blog"
        }
    ]
    const router = useRouter();

    return <div className="flex items-center justify-between bg-white border border-neutral-200 rounded-full px-5  py-2 mt-2">
        <div onClick={()=>router.push('/')}>
            <Image src={"/profile.png"} alt="logo" height={50} width={50} className="rounded-full"/>
        </div>
        <div className="flex gap-1 items-center">
            <Moon size={22} className="cursor-pointer "/>
            {headerItems.map((item) => (
                <Link key={item.title} className="font-medium text-neutral-600 border border-neutral-100 py-2 px-2 rounded-2xl hover:bg-neutral-100" href={item.href} >{item.title}</Link>
            ))}
        </div>
    </div>
}