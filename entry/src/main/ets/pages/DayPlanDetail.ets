import router from '@ohos.router';
import { DayPlan } from '../model/DayPlan';
import { TodoItem, TodoType } from '../model/TodoItem';
import { tripService } from '../service/TripService';

@Entry
@Component
struct DayPlanDetail {
  @State dayPlan: DayPlan | null = null;
  @State tripId: string = '';
  @State dayPlanId: string = '';

  aboutToAppear() {
    const params = router.getParams() as Record<string, Object>;
    if (params && params['tripId'] && params['dayPlanId']) {
      this.tripId = params['tripId'] as string;
      this.dayPlanId = params['dayPlanId'] as string;
      this.loadDayPlan();
    }
  }

  loadDayPlan() {
    const trip = tripService.getTripById(this.tripId);
    if (trip) {
      this.dayPlan = trip.dayPlans.find(dp => dp.id === this.dayPlanId) || null;
    }
  }

  getTodoTypeColor(type: TodoType): string {
    switch (type) {
      case TodoType.TICKET:
        return '#6366F1';
      case TodoType.RENTAL:
        return '#F59E0B';
      case TodoType.RESERVATION:
        return '#10B981';
      case TodoType.SHOPPING:
        return '#EC4899';
      default:
        return '#6B7280';
    }
  }

  getTodoTypeBgColor(type: TodoType): string {
    switch (type) {
      case TodoType.TICKET:
        return '#EEF2FF';
      case TodoType.RENTAL:
        return '#FEF3C7';
      case TodoType.RESERVATION:
        return '#D1FAE5';
      case TodoType.SHOPPING:
        return '#FCE7F3';
      default:
        return '#F3F4F6';
    }
  }

  getTodoTypeName(type: TodoType): string {
    switch (type) {
      case TodoType.TICKET:
        return '门票';
      case TodoType.RENTAL:
        return '租车';
      case TodoType.RESERVATION:
        return '预订';
      case TodoType.SHOPPING:
        return '购物';
      default:
        return '其他';
    }
  }

  build() {
    Column() {
      if (this.dayPlan) {
        this.Header()
        this.DayInfo()
        this.TodoList()
      }
    }
    .width('100%')
    .height('100%')
    .backgroundColor('#F5F6FA')
  }

  @Builder
  Header() {
    Row() {
      Button() {
        Image($r('sys.media.ohos_ic_public_back'))
          .width(24)
          .height(24)
          .fillColor('#1A1A2E')
      }
      .backgroundColor(Color.Transparent)
      .onClick(() => {
        router.back();
      })

      Text(this.dayPlan!.title)
        .fontSize(20)
        .fontWeight(FontWeight.Bold)
        .fontColor('#1A1A2E')
        .layoutWeight(1)
        .textAlign(TextAlign.Center)

      Button() {
        Image($r('sys.media.ohos_ic_public_edit'))
          .width(24)
          .height(24)
          .fillColor('#1A1A2E')
      }
      .backgroundColor(Color.Transparent)
    }
    .width('100%')
    .padding({ left: 16, right: 16, top: 16, bottom: 16 })
    .backgroundColor('#FFFFFF')
  }

  @Builder
  DayInfo() {
    Column() {
      Row() {
        Column() {
          Text('日期')
            .fontSize(12)
            .fontColor('#9CA3AF')
          Text(this.dayPlan!.date)
            .fontSize(16)
            .fontWeight(FontWeight.Medium)
            .fontColor('#1A1A2E')
        }
        .alignItems(HorizontalAlign.Start)
        .layoutWeight(1)

        if (this.dayPlan!.startTime && this.dayPlan!.endTime) {
          Column() {
            Text('时间')
              .fontSize(12)
              .fontColor('#9CA3AF')
            Text(`${this.dayPlan!.startTime} - ${this.dayPlan!.endTime}`)
              .fontSize(16)
              .fontWeight(FontWeight.Medium)
              .fontColor('#1A1A2E')
          }
          .alignItems(HorizontalAlign.Start)
          .layoutWeight(1)
        }
      }
      .width('100%')

      if (this.dayPlan!.location) {
        Divider()
          .color('#E5E7EB')
          .margin({ top: 12, bottom: 12 })

        Row() {
          Image($r('sys.media.ohos_ic_public_location'))
            .width(18)
            .height(18)
            .fillColor('#6366F1')
          Text(this.dayPlan!.location)
            .fontSize(14)
            .fontColor('#6B7280')
            .margin({ left: 8 })
            .layoutWeight(1)
        }
        .width('100%')
      }

      if (this.dayPlan!.transportMode) {
        Row() {
          Image($r('sys.media.ohos_ic_public_heart'))
            .width(18)
            .height(18)
            .fillColor('#F59E0B')
          Text(this.dayPlan!.transportMode)
            .fontSize(14)
            .fontColor('#6B7280')
            .margin({ left: 8 })
            .layoutWeight(1)
        }
        .width('100%')
        .margin({ top: 8 })
      }

      if (this.dayPlan!.description) {
        Divider()
          .color('#E5E7EB')
          .margin({ top: 12, bottom: 12 })

        Text('行程描述')
          .fontSize(12)
          .fontColor('#9CA3AF')
          .width('100%')
          .margin({ bottom: 8 })

        Text(this.dayPlan!.description)
          .fontSize(14)
          .fontColor('#1A1A2E')
          .width('100%')
          .lineHeight(22)
      }

      if (this.dayPlan!.notes) {
        Divider()
          .color('#E5E7EB')
          .margin({ top: 12, bottom: 12 })

        Text('备注')
          .fontSize(12)
          .fontColor('#9CA3AF')
          .width('100%')
          .margin({ bottom: 8 })

        Text(this.dayPlan!.notes)
          .fontSize(14)
          .fontColor('#6B7280')
          .width('100%')
          .lineHeight(22)
      }
    }
    .width('90%')
    .padding(20)
    .backgroundColor('#FFFFFF')
    .borderRadius(16)
    .margin({ top: 16 })
    .shadow({
      radius: 8,
      color: '#1A000000',
      offsetX: 0,
      offsetY: 2
    })
  }

  @Builder
  TodoList() {
    Column() {
      Row() {
        Text('待办事项')
          .fontSize(18)
          .fontWeight(FontWeight.Medium)
          .fontColor('#1A1A2E')
          .layoutWeight(1)

        Text(`${this.dayPlan!.todos.filter(t => t.isCompleted).length}/${this.dayPlan!.todos.length}`)
          .fontSize(14)
          .fontColor('#6B7280')
      }
      .width('100%')
      .padding({ left: 16, right: 16 })

      if (this.dayPlan!.todos.length === 0) {
        Column() {
          Image($r('sys.media.ohos_ic_public_empty'))
            .width(60)
            .height(60)
            .fillColor('#D1D5DB')
          Text('暂无待办事项')
            .fontSize(14)
            .fontColor('#9CA3AF')
            .margin({ top: 12 })
        }
        .width('100%')
        .layoutWeight(1)
        .justifyContent(FlexAlign.Center)
      } else {
        List({ space: 12 }) {
          ForEach(this.dayPlan!.todos, (todo: TodoItem) => {
            ListItem() {
              this.TodoCard(todo)
            }
          })
        }
        .width('100%')
        .padding({ left: 16, right: 16, top: 12, bottom: 12 })
        .layoutWeight(1)
      }
    }
    .width('100%')
    .margin({ top: 16 })
    .layoutWeight(1)
  }

  @Builder
  TodoCard(todo: TodoItem) {
    Row() {
      Button() {
        if (todo.isCompleted) {
          Image($r('sys.media.ohos_ic_public_select'))
            .width(20)
            .height(20)
            .fillColor('#FFFFFF')
        }
      }
      .width(24)
      .height(24)
      .backgroundColor(todo.isCompleted ? '#10B981' : '#FFFFFF')
      .border({ width: 2, color: todo.isCompleted ? '#10B981' : '#D1D5DB' })
      .borderRadius(12)
      .onClick(() => {
        tripService.toggleTodoCompletion(this.tripId, this.dayPlanId, todo.id);
        this.loadDayPlan();
      })

      Column() {
        Text(todo.title)
          .fontSize(15)
          .fontWeight(FontWeight.Medium)
          .fontColor(todo.isCompleted ? '#9CA3AF' : '#1A1A2E')
          .decoration({ type: todo.isCompleted ? TextDecorationType.LineThrough : TextDecorationType.None })

        Row() {
          Text(this.getTodoTypeName(todo.type))
            .fontSize(11)
            .fontColor(this.getTodoTypeColor(todo.type))
            .padding({ left: 8, right: 8, top: 2, bottom: 2 })
            .backgroundColor(this.getTodoTypeBgColor(todo.type))
            .borderRadius(8)

          if (todo.price > 0) {
            Text(`¥${todo.price}`)
              .fontSize(12)
              .fontColor('#10B981')
              .margin({ left: 8 })
          }

          if (todo.dueDate) {
            Text(todo.dueDate)
              .fontSize(11)
              .fontColor('#9CA3AF')
              .margin({ left: 8 })
          }
        }
        .margin({ top: 6 })
      }
      .alignItems(HorizontalAlign.Start)
      .layoutWeight(1)
      .margin({ left: 12 })
    }
    .width('100%')
    .padding(16)
    .backgroundColor('#FFFFFF')
    .borderRadius(12)
  }
}
