import { Github, Linkedin, Mail, Twitter } from "lucide-react"
import Link from "next/link"

type SocialItemsType = {
    title: string,
    icon: React.ReactNode,
    href: string
}
const socialsItems: SocialItemsType[] = [
    {
        title: "Email",
        icon: <Mail size={20}/>,
        href: "mailto:hiteshmeshramtgmail.com"
    },
    {
        title: "LinkedIn",
        icon: <Linkedin size={20}/>,
        href: "https://www.linkedin.com/in/hitesh-meshram-a37502290/"
    },
    {
        title: "GitHub",
        icon: <Github size={20}/>,
        href: "https://github.com/hiteshmeshram"
    },
    {
        title: "X",
        icon: <Twitter size={20}/>,
        href: "https://x.com/hiteshxx___"
    }
]
export const Socials = () => {
    return <div className="mt-5 flex gap-2">
        {socialsItems.map((item) => (
            <a target="_blank" key={item.title} href={item.href} className="flex items-center gap-1 border border-neutral-200 px-4 py-2 rounded-2xl hover:bg-neutral-100">
                {item.icon}
                {item.title}
            </a>
        ))}
    </div>
}