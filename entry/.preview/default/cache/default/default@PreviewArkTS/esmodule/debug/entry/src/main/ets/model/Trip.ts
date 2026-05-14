import type { Destination } from './Destination';
import type { DayPlan } from './DayPlan';
export class Trip {
    id: string;
    name: string;
    destinations: Destination[];
    dayPlans: DayPlan[];
    startDate: string;
    endDate: string;
    totalBudget: number;
    notes: string;
    isArchived: boolean;
    constructor(id: string, name: string, destinations: Destination[] = [], dayPlans: DayPlan[] = [], startDate: string = '', endDate: string = '', totalBudget: number = 0, notes: string = '', isArchived: boolean = false) {
        this.id = id;
        this.name = name;
        this.destinations = destinations;
        this.dayPlans = dayPlans;
        this.startDate = startDate;
        this.endDate = endDate;
        this.totalBudget = totalBudget;
        this.notes = notes;
        this.isArchived = isArchived;
    }
}
