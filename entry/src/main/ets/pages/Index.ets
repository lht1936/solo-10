import router from '@ohos.router';
import { Trip } from '../model/Trip';
import { tripService } from '../service/TripService';

@Entry
@Component
struct Index {
  @State trips: Trip[] = [];
  @State searchQuery: string = '';

  aboutToAppear() {
    this.loadTrips();
  }

  loadTrips() {
    this.trips = tripService.getAllTrips();
  }

  get filteredTrips(): Trip[] {
    if (!this.searchQuery.trim()) {
      return this.trips;
    }
    return this.trips.filter(trip =>
      trip.name.toLowerCase().includes(this.searchQuery.toLowerCase())
    );
  }

  build() {
    Column() {
      this.Header()
      this.SearchBar()
      this.TripList()
      this.AddButton()
    }
    .width('100%')
    .height('100%')
    .backgroundColor('#F5F6FA')
  }

  @Builder
  Header() {
    Column() {
      Text('旅行规划')
        .fontSize(28)
        .fontWeight(FontWeight.Bold)
        .fontColor('#1A1A2E')
      Text('管理你的精彩旅程')
        .fontSize(14)
        .fontColor('#6B7280')
        .margin({ top: 4 })
    }
    .width('100%')
    .padding({ top: 20, bottom: 20, left: 20, right: 20 })
    .backgroundColor('#FFFFFF')
  }

  @Builder
  SearchBar() {
    Row() {
      Image($r('sys.media.ohos_ic_public_search'))
        .width(20)
        .height(20)
        .fillColor('#9CA3AF')
        .margin({ right: 10 })

      TextInput({ placeholder: '搜索旅行计划...' })
        .layoutWeight(1)
        .backgroundColor(Color.Transparent)
        .fontSize(16)
        .onChange((value: string) => {
          this.searchQuery = value;
        })
    }
    .width('90%')
    .height(48)
    .padding({ left: 16, right: 16 })
    .backgroundColor('#FFFFFF')
    .borderRadius(12)
    .shadow({
      radius: 8,
      color: '#1A000000',
      offsetX: 0,
      offsetY: 2
    })
    .margin({ top: 16, bottom: 16 })
  }

  @Builder
  TripList() {
    if (this.filteredTrips.length === 0) {
      Column() {
        Image($r('sys.media.ohos_ic_public_empty'))
          .width(80)
          .height(80)
          .fillColor('#D1D5DB')
        Text('暂无旅行计划')
          .fontSize(16)
          .fontColor('#9CA3AF')
          .margin({ top: 16 })
      }
      .width('100%')
      .layoutWeight(1)
      .justifyContent(FlexAlign.Center)
    } else {
      List({ space: 16 }) {
        ForEach(this.filteredTrips, (trip: Trip) => {
          ListItem() {
            this.TripCard(trip)
          }
        })
      }
      .width('90%')
      .layoutWeight(1)
      .padding({ top: 8, bottom: 8 })
    }
  }

  @Builder
  TripCard(trip: Trip) {
    Column() {
      Row() {
        Column() {
          Text(trip.name)
            .fontSize(18)
            .fontWeight(FontWeight.Medium)
            .fontColor('#1A1A2E')
          Text(`${trip.startDate} - ${trip.endDate}`)
            .fontSize(13)
            .fontColor('#6B7280')
            .margin({ top: 4 })
        }
        .alignItems(HorizontalAlign.Start)
        .layoutWeight(1)

        Column() {
          Text(`${trip.destinations.length} 个目的地`)
            .fontSize(12)
            .fontColor('#FFFFFF')
            .padding({ left: 10, right: 10, top: 4, bottom: 4 })
            .backgroundColor('#6366F1')
            .borderRadius(20)
        }
      }
      .width('100%')

      if (trip.destinations.length > 0) {
        Row() {
          ForEach(trip.destinations.slice(0, 3), (dest) => {
            Text(dest.name)
              .fontSize(12)
              .fontColor('#6B7280')
              .padding({ left: 8, right: 8, top: 4, bottom: 4 })
              .backgroundColor('#F3F4F6')
              .borderRadius(8)
              .margin({ right: 8 })
          })
          if (trip.destinations.length > 3) {
            Text(`+${trip.destinations.length - 3}`)
              .fontSize(12)
              .fontColor('#6B7280')
              .padding({ left: 8, right: 8, top: 4, bottom: 4 })
              .backgroundColor('#F3F4F6')
              .borderRadius(8)
          }
        }
        .width('100%')
        .margin({ top: 12 })
      }

      Row() {
        Column() {
          Text('预算')
            .fontSize(12)
            .fontColor('#9CA3AF')
          Text(`¥${trip.totalBudget}`)
            .fontSize(16)
            .fontWeight(FontWeight.Medium)
            .fontColor('#10B981')
        }
        .alignItems(HorizontalAlign.Start)

        Column() {
          Text('行程天数')
            .fontSize(12)
            .fontColor('#9CA3AF')
          Text(`${trip.dayPlans.length} 天`)
            .fontSize(16)
            .fontWeight(FontWeight.Medium)
            .fontColor('#6366F1')
        }
        .alignItems(HorizontalAlign.Start)
        .margin({ left: 32 })
      }
      .width('100%')
      .margin({ top: 16 })
      .justifyContent(FlexAlign.Start)
    }
    .width('100%')
    .padding(16)
    .backgroundColor('#FFFFFF')
    .borderRadius(16)
    .shadow({
      radius: 8,
      color: '#1A000000',
      offsetX: 0,
      offsetY: 2
    })
    .onClick(() => {
      router.pushUrl({
        url: 'pages/TripDetail',
        params: { tripId: trip.id }
      })
    })
  }

  @Builder
  AddButton() {
    Button() {
      Image($r('sys.media.ohos_ic_public_add'))
        .width(24)
        .height(24)
        .fillColor('#FFFFFF')
    }
    .width(56)
    .height(56)
    .backgroundColor('#6366F1')
    .borderRadius(28)
    .shadow({
      radius: 12,
      color: '#406366F1',
      offsetX: 0,
      offsetY: 4
    })
    .position({ x: '80%', y: '85%' })
    .onClick(() => {
      this.showCreateTripDialog();
    })
  }

  showCreateTripDialog() {
    AlertDialog.show({
      title: '创建新旅行',
      message: '功能开发中，敬请期待！',
      confirm: {
        value: '确定',
        action: () => {
        }
      }
    })
  }
}
