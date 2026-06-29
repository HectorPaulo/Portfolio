interface Project {
    title: string,
    role: string,
    year: number,
    stack: string[],
    challenge: string,
    solution: string,
    github: string
    mediaType?: mediaType,
    mediaUrl?: string,
}

enum mediaType {
    video = "video",
    image = "image",
}