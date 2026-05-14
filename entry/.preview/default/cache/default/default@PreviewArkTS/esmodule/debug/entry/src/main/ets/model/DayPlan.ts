import type { TodoItem } from './TodoItem';
export class DayPlan {
    id: string;
    date: string;
    title: string;
    description: string;
    startTime: string;
    endTime: string;
    location: string;
    transportMode: string;
    todos: TodoItem[];
    notes: string;
    constructor(id: string, date: string, title: string, description: string = '', startTime: string = '', endTime: string = '', location: string = '', transportMode: string = '', todos: TodoItem[] = [], notes: string = '') {
        this.id = id;
        this.date = date;
        this.title = title;
        this.description = description;
        this.startTime = startTime;
        this.endTime = endTime;
        this.location = location;
        this.transportMode = transportMode;
        this.todos = todos;
        this.notes = notes;
    }
}
