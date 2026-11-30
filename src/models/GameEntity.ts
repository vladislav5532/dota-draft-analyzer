export abstract class GameEntity<T extends string | number> {
    public readonly id: T
    public readonly name: string
    public readonly image: string

    constructor(id: T, name: string, image: string) {
        this.id = id
        this.name = name
        this.image = image
    }

    public abstract getDescription(): string

    public matchesSearch(query: string): boolean {
        return this.name
            .toLowerCase()
            .includes(query.trim().toLowerCase())
    }
}