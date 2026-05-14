import { Trip } from '../model/Trip';
import { Destination } from '../model/Destination';
import { DayPlan } from '../model/DayPlan';
import { TodoItem, TodoType } from '../model/TodoItem';

export class TripService {
  private trips: Trip[] = [];

  constructor() {
    this.initSampleData();
  }

  private initSampleData(): void {
    const sampleTrips = this.createSampleTrips();
    this.trips = sampleTrips;
  }

  private createSampleTrips(): Trip[] {
    const trips: Trip[] = [];

    const japanTrip = new Trip(
      '1',
      '日本东京之旅',
      [
        new Destination(
          'd1',
          '东京',
          '日本',
          '日本首都，现代与传统交融的大都市',
          '',
          '2024-05-01',
          '2024-05-07',
          15000,
          '记得带转换插头'
        ),
        new Destination(
          'd2',
          '京都',
          '日本',
          '千年古都，拥有众多世界文化遗产',
          '',
          '2024-05-05',
          '2024-05-07',
          8000,
          ''
        )
      ],
      [
        new DayPlan(
          'dp1',
          '2024-05-01',
          '抵达东京',
          '从中国出发，抵达成田机场，前往酒店办理入住',
          '09:00',
          '18:00',
          '成田机场 → 新宿',
          '飞机 + 地铁',
          [
            new TodoItem('t1', '机场快线车票', TodoType.TICKET, false, 3000, '2024-05-01', '成田特快'),
            new TodoItem('t2', '酒店预订确认', TodoType.RESERVATION, true, 1200, '2024-05-01', '新宿华盛顿酒店')
          ],
          '晚上可以在新宿逛逛'
        ),
        new DayPlan(
          'dp2',
          '2024-05-02',
          '浅草寺 + 晴空塔',
          '上午游览浅草寺，下午登晴空塔俯瞰东京全景',
          '08:00',
          '20:00',
          '浅草 → 晴空塔',
          '地铁 + 步行',
          [
            new TodoItem('t3', '晴空塔门票', TodoType.TICKET, false, 2100, '2024-05-02', ''),
            new TodoItem('t4', '租借和服', TodoType.OTHER, false, 3500, '2024-05-02', '浅草和服租赁店')
          ],
          '午餐推荐在浅草附近的天妇罗店'
        )
      ],
      '2024-05-01',
      '2024-05-07',
      25000,
      '第一次去日本，期待！',
      false
    );

    const thailandTrip = new Trip(
      '2',
      '泰国普吉岛度假',
      [
        new Destination(
          'd3',
          '普吉岛',
          '泰国',
          '泰国最大岛屿，著名的度假胜地',
          '',
          '2024-06-10',
          '2024-06-17',
          12000,
          '防晒霜必备'
        )
      ],
      [
        new DayPlan(
          'dp3',
          '2024-06-10',
          '抵达普吉岛',
          '抵达普吉国际机场，前往芭东海滩酒店',
          '14:00',
          '22:00',
          '普吉机场 → 芭东',
          '飞机 + 出租车',
          [
            new TodoItem('t5', '机场接送', TodoType.RENTAL, true, 300, '2024-06-10', ''),
            new TodoItem('t6', '酒店入住', TodoType.RESERVATION, true, 800, '2024-06-10', '海景房')
          ],
          ''
        )
      ],
      '2024-06-10',
      '2024-06-17',
      15000,
      '放松身心的海岛之旅',
      false
    );

    trips.push(japanTrip, thailandTrip);
    return trips;
  }

  getAllTrips(): Trip[] {
    return this.trips.filter(trip => !trip.isArchived);
  }

  getArchivedTrips(): Trip[] {
    return this.trips.filter(trip => trip.isArchived);
  }

  getTripById(id: string): Trip | undefined {
    return this.trips.find(trip => trip.id === id);
  }

  addTrip(trip: Trip): void {
    this.trips.push(trip);
  }

  updateTrip(updatedTrip: Trip): void {
    const index = this.trips.findIndex(trip => trip.id === updatedTrip.id);
    if (index !== -1) {
      this.trips[index] = updatedTrip;
    }
  }

  deleteTrip(id: string): void {
    this.trips = this.trips.filter(trip => trip.id !== id);
  }

  archiveTrip(id: string): void {
    const trip = this.getTripById(id);
    if (trip) {
      trip.isArchived = true;
    }
  }

  addDayPlan(tripId: string, dayPlan: DayPlan): void {
    const trip = this.getTripById(tripId);
    if (trip) {
      trip.dayPlans.push(dayPlan);
    }
  }

  updateDayPlan(tripId: string, updatedDayPlan: DayPlan): void {
    const trip = this.getTripById(tripId);
    if (trip) {
      const index = trip.dayPlans.findIndex(dp => dp.id === updatedDayPlan.id);
      if (index !== -1) {
        trip.dayPlans[index] = updatedDayPlan;
      }
    }
  }

  deleteDayPlan(tripId: string, dayPlanId: string): void {
    const trip = this.getTripById(tripId);
    if (trip) {
      trip.dayPlans = trip.dayPlans.filter(dp => dp.id !== dayPlanId);
    }
  }

  addTodoItem(tripId: string, dayPlanId: string, todoItem: TodoItem): void {
    const trip = this.getTripById(tripId);
    if (trip) {
      const dayPlan = trip.dayPlans.find(dp => dp.id === dayPlanId);
      if (dayPlan) {
        dayPlan.todos.push(todoItem);
      }
    }
  }

  updateTodoItem(tripId: string, dayPlanId: string, updatedTodo: TodoItem): void {
    const trip = this.getTripById(tripId);
    if (trip) {
      const dayPlan = trip.dayPlans.find(dp => dp.id === dayPlanId);
      if (dayPlan) {
        const index = dayPlan.todos.findIndex(t => t.id === updatedTodo.id);
        if (index !== -1) {
          dayPlan.todos[index] = updatedTodo;
        }
      }
    }
  }

  toggleTodoCompletion(tripId: string, dayPlanId: string, todoId: string): void {
    const trip = this.getTripById(tripId);
    if (trip) {
      const dayPlan = trip.dayPlans.find(dp => dp.id === dayPlanId);
      if (dayPlan) {
        const todo = dayPlan.todos.find(t => t.id === todoId);
        if (todo) {
          todo.isCompleted = !todo.isCompleted;
        }
      }
    }
  }

  deleteTodoItem(tripId: string, dayPlanId: string, todoId: string): void {
    const trip = this.getTripById(tripId);
    if (trip) {
      const dayPlan = trip.dayPlans.find(dp => dp.id === dayPlanId);
      if (dayPlan) {
        dayPlan.todos = dayPlan.todos.filter(t => t.id !== todoId);
      }
    }
  }

  addDestination(tripId: string, destination: Destination): void {
    const trip = this.getTripById(tripId);
    if (trip) {
      trip.destinations.push(destination);
    }
  }

  updateDestination(tripId: string, updatedDestination: Destination): void {
    const trip = this.getTripById(tripId);
    if (trip) {
      const index = trip.destinations.findIndex(d => d.id === updatedDestination.id);
      if (index !== -1) {
        trip.destinations[index] = updatedDestination;
      }
    }
  }

  deleteDestination(tripId: string, destinationId: string): void {
    const trip = this.getTripById(tripId);
    if (trip) {
      trip.destinations = trip.destinations.filter(d => d.id !== destinationId);
    }
  }

  generateId(): string {
    return Date.now().toString() + Math.random().toString(36).substr(2, 9);
  }
}

export const tripService = new TripService();
