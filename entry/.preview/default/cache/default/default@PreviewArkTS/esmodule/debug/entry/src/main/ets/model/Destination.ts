export class Destination {
    id: string;
    name: string;
    country: string;
    description: string;
    imageUrl: string;
    startDate: string;
    endDate: string;
    budget: number;
    notes: string;
    constructor(id: string, name: string, country: string, description: string, imageUrl: string, startDate: string, endDate: string, budget: number, notes: string) {
        this.id = id;
        this.name = name;
        this.country = country;
        this.description = description;
        this.imageUrl = imageUrl;
        this.startDate = startDate;
        this.endDate = endDate;
        this.budget = budget;
        this.notes = notes;
    }
}
