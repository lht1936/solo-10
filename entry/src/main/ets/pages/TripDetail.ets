import router from '@ohos.router';
import { Trip } from '../model/Trip';
import { DayPlan } from '../model/DayPlan';
import { tripService } from '../service/TripService';

@Entry
@Component
struct TripDetail {
  @State trip: Trip | null = null;
  @State tripId: string = '';

  aboutToAppear() {
    const params = router.getParams() as Record<string, Object>;
    if (params && params['tripId']) {
      this.tripId = params['tripId'] as string;
      this.loadTrip();
    }
  }

  loadTrip() {
    this.trip = tripService.getTripById(this.tripId) || null;
  }

  build() {
    Column() {
      if (this.trip) {
        this.Header()
        this.TripInfo()
        this.TabSection()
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

      Text(this.trip!.name)
        .fontSize(20)
        .fontWeight(FontWeight.Bold)
        .fontColor('#1A1A2E')
        .layoutWeight(1)
        .textAlign(TextAlign.Center)

      Button() {
        Image($r('sys.media.ohos_ic_public_more'))
          .width(24)
          .height(24)
          .fillColor('#1A1A2E')
      }
      .backgroundColor(Color.Transparent)
      .onClick(() => {
        this.showMenu();
      })
    }
    .width('100%')
    .padding({ left: 16, right: 16, top: 16, bottom: 16 })
    .backgroundColor('#FFFFFF')
  }

  @Builder
  TripInfo() {
    Column() {
      Row() {
        Column() {
          Text('出发日期')
            .fontSize(12)
            .fontColor('#9CA3AF')
          Text(this.trip!.startDate)
            .fontSize(16)
            .fontWeight(FontWeight.Medium)
            .fontColor('#1A1A2E')
        }
        .alignItems(HorizontalAlign.Start)
        .layoutWeight(1)

        Column() {
          Text('返回日期')
            .fontSize(12)
            .fontColor('#9CA3AF')
          Text(this.trip!.endDate)
            .fontSize(16)
            .fontWeight(FontWeight.Medium)
            .fontColor('#1A1A2E')
        }
        .alignItems(HorizontalAlign.Start)
        .layoutWeight(1)
      }
      .width('100%')

      Divider()
        .color('#E5E7EB')
        .margin({ top: 16, bottom: 16 })

      Row() {
        Column() {
          Text('总预算')
            .fontSize(12)
            .fontColor('#9CA3AF')
          Text(`¥${this.trip!.totalBudget}`)
            .fontSize(20)
            .fontWeight(FontWeight.Bold)
            .fontColor('#10B981')
        }
        .alignItems(HorizontalAlign.Start)
        .layoutWeight(1)

        Column() {
          Text('目的地')
            .fontSize(12)
            .fontColor('#9CA3AF')
          Text(`${this.trip!.destinations.length} 个`)
            .fontSize(20)
            .fontWeight(FontWeight.Bold)
            .fontColor('#6366F1')
        }
        .alignItems(HorizontalAlign.Start)
        .layoutWeight(1)

        Column() {
          Text('行程')
            .fontSize(12)
            .fontColor('#9CA3AF')
          Text(`${this.trip!.dayPlans.length} 天`)
            .fontSize(20)
            .fontWeight(FontWeight.Bold)
            .fontColor('#F59E0B')
        }
        .alignItems(HorizontalAlign.Start)
        .layoutWeight(1)
      }
      .width('100%')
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
  TabSection() {
    Column() {
      Tabs({ barPosition: BarPosition.Start }) {
        TabContent() {
          this.DayPlanList()
        }
        .tabBar('每日行程')

        TabContent() {
          this.DestinationList()
        }
        .tabBar('目的地')

        TabContent() {
          this.NotesSection()
        }
        .tabBar('备注')
      }
      .barMode(BarMode.Fixed)
      .barBackgroundColor('#FFFFFF')
      .animationDuration(300)
      .layoutWeight(1)
    }
    .width('100%')
    .margin({ top: 16 })
  }

  @Builder
  DayPlanList() {
    Column() {
      if (this.trip!.dayPlans.length === 0) {
        Column() {
          Image($r('sys.media.ohos_ic_public_empty'))
            .width(60)
            .height(60)
            .fillColor('#D1D5DB')
          Text('暂无行程安排')
            .fontSize(14)
            .fontColor('#9CA3AF')
            .margin({ top: 12 })
        }
        .width('100%')
        .layoutWeight(1)
        .justifyContent(FlexAlign.Center)
      } else {
        List({ space: 12 }) {
          ForEach(this.trip!.dayPlans, (dayPlan: DayPlan, index: number) => {
            ListItem() {
              this.DayPlanCard(dayPlan, index)
            }
          })
        }
        .width('100%')
        .padding({ left: 16, right: 16, top: 12, bottom: 12 })
        .layoutWeight(1)
      }
    }
    .width('100%')
    .height('100%')
  }

  @Builder
  DayPlanCard(dayPlan: DayPlan, index: number) {
    Column() {
      Row() {
        Column() {
          Text(`第 ${index + 1} 天`)
            .fontSize(14)
            .fontWeight(FontWeight.Medium)
            .fontColor('#6366F1')
          Text(dayPlan.date)
            .fontSize(12)
            .fontColor('#9CA3AF')
            .margin({ top: 2 })
        }
        .alignItems(HorizontalAlign.Start)
        .layoutWeight(1)

        Text(`${dayPlan.todos.length} 项待办`)
          .fontSize(12)
          .fontColor('#F59E0B')
          .padding({ left: 10, right: 10, top: 4, bottom: 4 })
          .backgroundColor('#FEF3C7')
          .borderRadius(12)
      }
      .width('100%')

      Text(dayPlan.title)
        .fontSize(16)
        .fontWeight(FontWeight.Medium)
        .fontColor('#1A1A2E')
        .margin({ top: 12 })

      if (dayPlan.description) {
        Text(dayPlan.description)
          .fontSize(13)
          .fontColor('#6B7280')
          .margin({ top: 6 })
          .maxLines(2)
          .textOverflow({ overflow: TextOverflow.Ellipsis })
      }

      if (dayPlan.location) {
        Row() {
          Image($r('sys.media.ohos_ic_public_location'))
            .width(14)
            .height(14)
            .fillColor('#6B7280')
          Text(dayPlan.location)
            .fontSize(12)
            .fontColor('#6B7280')
            .margin({ left: 4 })
        }
        .margin({ top: 8 })
      }
    }
    .width('100%')
    .padding(16)
    .backgroundColor('#FFFFFF')
    .borderRadius(12)
    .onClick(() => {
      router.pushUrl({
        url: 'pages/DayPlanDetail',
        params: { tripId: this.tripId, dayPlanId: dayPlan.id }
      })
    })
  }

  @Builder
  DestinationList() {
    Column() {
      if (this.trip!.destinations.length === 0) {
        Column() {
          Image($r('sys.media.ohos_ic_public_empty'))
            .width(60)
            .height(60)
            .fillColor('#D1D5DB')
          Text('暂无目的地')
            .fontSize(14)
            .fontColor('#9CA3AF')
            .margin({ top: 12 })
        }
        .width('100%')
        .layoutWeight(1)
        .justifyContent(FlexAlign.Center)
      } else {
        List({ space: 12 }) {
          ForEach(this.trip!.destinations, (dest) => {
            ListItem() {
              Column() {
                Row() {
                  Column() {
                    Text(dest.name)
                      .fontSize(16)
                      .fontWeight(FontWeight.Medium)
                      .fontColor('#1A1A2E')
                    Text(dest.country)
                      .fontSize(12)
                      .fontColor('#9CA3AF')
                      .margin({ top: 2 })
                  }
                  .alignItems(HorizontalAlign.Start)
                  .layoutWeight(1)

                  Text(`¥${dest.budget}`)
                    .fontSize(14)
                    .fontWeight(FontWeight.Medium)
                    .fontColor('#10B981')
                }
                .width('100%')

                if (dest.description) {
                  Text(dest.description)
                    .fontSize(13)
                    .fontColor('#6B7280')
                    .margin({ top: 8 })
                    .maxLines(2)
                    .textOverflow({ overflow: TextOverflow.Ellipsis })
                }

                Row() {
                  Text(`${dest.startDate} - ${dest.endDate}`)
                    .fontSize(12)
                    .fontColor('#6366F1')
                    .padding({ left: 10, right: 10, top: 4, bottom: 4 })
                    .backgroundColor('#EEF2FF')
                    .borderRadius(8)
                }
                .margin({ top: 12 })
              }
              .width('100%')
              .padding(16)
              .backgroundColor('#FFFFFF')
              .borderRadius(12)
            }
          })
        }
        .width('100%')
        .padding({ left: 16, right: 16, top: 12, bottom: 12 })
        .layoutWeight(1)
      }
    }
    .width('100%')
    .height('100%')
  }

  @Builder
  NotesSection() {
    Column() {
      if (this.trip!.notes) {
        Text(this.trip!.notes)
          .fontSize(14)
          .fontColor('#1A1A2E')
          .width('100%')
          .padding(16)
          .backgroundColor('#FFFFFF')
          .borderRadius(12)
          .margin(16)
      } else {
        Column() {
          Image($r('sys.media.ohos_ic_public_empty'))
            .width(60)
            .height(60)
            .fillColor('#D1D5DB')
          Text('暂无备注')
            .fontSize(14)
            .fontColor('#9CA3AF')
            .margin({ top: 12 })
        }
        .width('100%')
        .layoutWeight(1)
        .justifyContent(FlexAlign.Center)
      }
    }
    .width('100%')
    .height('100%')
  }

  showMenu() {
    AlertDialog.show({
      title: '操作',
      message: '选择您要进行的操作',
      primaryButton: {
        value: '归档',
        action: () => {
        }
      },
      secondaryButton: {
        value: '删除',
        action: () => {
        }
      }
    })
  }
}
