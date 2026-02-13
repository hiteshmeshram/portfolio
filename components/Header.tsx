import Image from "next/image"
import Link from "next/link"
import image from './public/profile.png'
type HeaderItems = {
    title: string,
    href: string
}
export const Header = () => {
    const headerItems: HeaderItems[] = [
        {
            title: "About",
            href: "/about"
        },{
            title: "Projects",
            href: "/projects"
        },{
            title: "Blog",
            href: "/blog"
        },{
            title: "Contact",
            href: "/contact"
        }
    ]
    return <div className="flex items-center justify-between bg-white border border-neutral-200 rounded-full px-5  py-2 mt-2">
        <div>
            <Image src={"/profile.png"} alt="logo" height={50} width={50} className="rounded-full"/>
        </div>
        <div className="flex gap-2">
            {headerItems.map((item) => (
                <Link key={item.title} className="font-medium" href={item.href}>{item.title}</Link>
            ))}
        </div>
    </div>
}