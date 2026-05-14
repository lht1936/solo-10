export enum TodoType {
    TICKET = "ticket",
    RENTAL = "rental",
    RESERVATION = "reservation",
    SHOPPING = "shopping",
    OTHER = "other"
}
export class TodoItem {
    id: string;
    title: string;
    type: TodoType;
    isCompleted: boolean;
    price: number;
    dueDate: string;
    notes: string;
    constructor(id: string, title: string, type: TodoType, isCompleted: boolean = false, price: number = 0, dueDate: string = '', notes: string = '') {
        this.id = id;
        this.title = title;
        this.type = type;
        this.isCompleted = isCompleted;
        this.price = price;
        this.dueDate = dueDate;
        this.notes = notes;
    }
}
