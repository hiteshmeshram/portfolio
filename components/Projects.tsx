import Image from "next/image"


type ProjectListType = {
    imageUrl: string,
    title: string,
    description: string
}
const projectsList: ProjectListType[] = [
    {
        imageUrl: "/textify.png",
        title: "Textify Ai",
        description: "An AI-powered text processing application that transforms and enhances text using advanced natural language processing. Features include text summarization, translation, and intelligent text analysis."
    },
    {
        imageUrl: "/netflix.png",
        title: "Netflix-Gpt",
        description: "A Netflix-inspired streaming platform enhanced with GPT-powered features including AI-driven movie recommendations, intelligent search, and personalized content discovery based on user preferences."
    },
    {
        imageUrl: "/food.png",
        title: "Swiggy",
        description: "A full-stack food delivery application clone featuring restaurant browsing, menu management, cart functionality, and order tracking. Built with modern web technologies for seamless user experience."
    },
]
export const Projects = ({extraTitle}: {extraTitle?: string}) => {
    return <div className="mt-10">
        <h1 className="mb-2 tracking-tight font-medium text-neutral-600">I love building things</h1>
        {extraTitle && <h1 className="font-medium text-neutral-600 mb-4">{extraTitle}</h1>}
        <div className="grid grid-cols-3 gap-2">
            {projectsList.map((p) => <Card key={p.title} item={p}/>)}
        </div>
    </div>
}

const Card = ({item}: {
    item: ProjectListType
}) => {
    return <div className="p-2 flex flex-col rounded-t-2xl">
        <div>
            <Image className="rounded-2xl" width={400} height={500}  alt="image" src={item.imageUrl}></Image>
        </div>
        <div className="flex flex-col mt-5">
            <h1 className="font-medium text-neutral-500">{item.title}</h1>
            <p className="text-neutral-400 mt-1 text-sm  max-h-20 ">{item.description}</p>
        </div>
    </div>
}