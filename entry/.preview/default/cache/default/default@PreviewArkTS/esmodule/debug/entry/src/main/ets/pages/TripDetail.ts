if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface TripDetail_Params {
    trip?: Trip | null;
    tripId?: string;
}
import router from "@ohos:router";
import type { Trip } from '../model/Trip';
import type { DayPlan } from '../model/DayPlan';
import { tripService } from "@bundle:com.travel.planner/entry/ets/service/TripService";
class TripDetail extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.__trip = new ObservedPropertyObjectPU(null, this, "trip");
        this.__tripId = new ObservedPropertySimplePU('', this, "tripId");
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: TripDetail_Params) {
        if (params.trip !== undefined) {
            this.trip = params.trip;
        }
        if (params.tripId !== undefined) {
            this.tripId = params.tripId;
        }
    }
    updateStateVars(params: TripDetail_Params) {
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__trip.purgeDependencyOnElmtId(rmElmtId);
        this.__tripId.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__trip.aboutToBeDeleted();
        this.__tripId.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private __trip: ObservedPropertyObjectPU<Trip | null>;
    get trip() {
        return this.__trip.get();
    }
    set trip(newValue: Trip | null) {
        this.__trip.set(newValue);
    }
    private __tripId: ObservedPropertySimplePU<string>;
    get tripId() {
        return this.__tripId.get();
    }
    set tripId(newValue: string) {
        this.__tripId.set(newValue);
    }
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
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/pages/TripDetail.ets(25:5)", "entry");
            Column.width('100%');
            Column.height('100%');
            Column.backgroundColor('#F5F6FA');
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.trip) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.Header.bind(this)();
                    this.TripInfo.bind(this)();
                    this.TabSection.bind(this)();
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                });
            }
        }, If);
        If.pop();
        Column.pop();
    }
    Header(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.debugLine("entry/src/main/ets/pages/TripDetail.ets(39:5)", "entry");
            Row.width('100%');
            Row.padding({ left: 16, right: 16, top: 16, bottom: 16 });
            Row.backgroundColor('#FFFFFF');
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Button.createWithChild();
            Button.debugLine("entry/src/main/ets/pages/TripDetail.ets(40:7)", "entry");
            Button.backgroundColor(Color.Transparent);
            Button.onClick(() => {
                router.back();
            });
        }, Button);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Image.create($r('sys.media.ohos_ic_public_back'));
            Image.debugLine("entry/src/main/ets/pages/TripDetail.ets(41:9)", "entry");
            Image.width(24);
            Image.height(24);
            Image.fillColor('#1A1A2E');
        }, Image);
        Button.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.trip!.name);
            Text.debugLine("entry/src/main/ets/pages/TripDetail.ets(51:7)", "entry");
            Text.fontSize(20);
            Text.fontWeight(FontWeight.Bold);
            Text.fontColor('#1A1A2E');
            Text.layoutWeight(1);
            Text.textAlign(TextAlign.Center);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Button.createWithChild();
            Button.debugLine("entry/src/main/ets/pages/TripDetail.ets(58:7)", "entry");
            Button.backgroundColor(Color.Transparent);
            Button.onClick(() => {
                this.showMenu();
            });
        }, Button);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Image.create({ "id": 125830217, "type": 20000, params: [], "bundleName": "com.travel.planner", "moduleName": "entry" });
            Image.debugLine("entry/src/main/ets/pages/TripDetail.ets(59:9)", "entry");
            Image.width(24);
            Image.height(24);
            Image.fillColor('#1A1A2E');
        }, Image);
        Button.pop();
        Row.pop();
    }
    TripInfo(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/pages/TripDetail.ets(76:5)", "entry");
            Column.width('90%');
            Column.padding(20);
            Column.backgroundColor('#FFFFFF');
            Column.borderRadius(16);
            Column.margin({ top: 16 });
            Column.shadow({
                radius: 8,
                color: '#1A000000',
                offsetX: 0,
                offsetY: 2
            });
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.debugLine("entry/src/main/ets/pages/TripDetail.ets(77:7)", "entry");
            Row.width('100%');
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/pages/TripDetail.ets(78:9)", "entry");
            Column.alignItems(HorizontalAlign.Start);
            Column.layoutWeight(1);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('出发日期');
            Text.debugLine("entry/src/main/ets/pages/TripDetail.ets(79:11)", "entry");
            Text.fontSize(12);
            Text.fontColor('#9CA3AF');
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.trip!.startDate);
            Text.debugLine("entry/src/main/ets/pages/TripDetail.ets(82:11)", "entry");
            Text.fontSize(16);
            Text.fontWeight(FontWeight.Medium);
            Text.fontColor('#1A1A2E');
        }, Text);
        Text.pop();
        Column.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/pages/TripDetail.ets(90:9)", "entry");
            Column.alignItems(HorizontalAlign.Start);
            Column.layoutWeight(1);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('返回日期');
            Text.debugLine("entry/src/main/ets/pages/TripDetail.ets(91:11)", "entry");
            Text.fontSize(12);
            Text.fontColor('#9CA3AF');
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.trip!.endDate);
            Text.debugLine("entry/src/main/ets/pages/TripDetail.ets(94:11)", "entry");
            Text.fontSize(16);
            Text.fontWeight(FontWeight.Medium);
            Text.fontColor('#1A1A2E');
        }, Text);
        Text.pop();
        Column.pop();
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Divider.create();
            Divider.debugLine("entry/src/main/ets/pages/TripDetail.ets(104:7)", "entry");
            Divider.color('#E5E7EB');
            Divider.margin({ top: 16, bottom: 16 });
        }, Divider);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.debugLine("entry/src/main/ets/pages/TripDetail.ets(108:7)", "entry");
            Row.width('100%');
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/pages/TripDetail.ets(109:9)", "entry");
            Column.alignItems(HorizontalAlign.Start);
            Column.layoutWeight(1);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('总预算');
            Text.debugLine("entry/src/main/ets/pages/TripDetail.ets(110:11)", "entry");
            Text.fontSize(12);
            Text.fontColor('#9CA3AF');
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(`¥${this.trip!.totalBudget}`);
            Text.debugLine("entry/src/main/ets/pages/TripDetail.ets(113:11)", "entry");
            Text.fontSize(20);
            Text.fontWeight(FontWeight.Bold);
            Text.fontColor('#10B981');
        }, Text);
        Text.pop();
        Column.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/pages/TripDetail.ets(121:9)", "entry");
            Column.alignItems(HorizontalAlign.Start);
            Column.layoutWeight(1);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('目的地');
            Text.debugLine("entry/src/main/ets/pages/TripDetail.ets(122:11)", "entry");
            Text.fontSize(12);
            Text.fontColor('#9CA3AF');
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(`${this.trip!.destinations.length} 个`);
            Text.debugLine("entry/src/main/ets/pages/TripDetail.ets(125:11)", "entry");
            Text.fontSize(20);
            Text.fontWeight(FontWeight.Bold);
            Text.fontColor('#6366F1');
        }, Text);
        Text.pop();
        Column.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/pages/TripDetail.ets(133:9)", "entry");
            Column.alignItems(HorizontalAlign.Start);
            Column.layoutWeight(1);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('行程');
            Text.debugLine("entry/src/main/ets/pages/TripDetail.ets(134:11)", "entry");
            Text.fontSize(12);
            Text.fontColor('#9CA3AF');
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(`${this.trip!.dayPlans.length} 天`);
            Text.debugLine("entry/src/main/ets/pages/TripDetail.ets(137:11)", "entry");
            Text.fontSize(20);
            Text.fontWeight(FontWeight.Bold);
            Text.fontColor('#F59E0B');
        }, Text);
        Text.pop();
        Column.pop();
        Row.pop();
        Column.pop();
    }
    TabSection(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/pages/TripDetail.ets(162:5)", "entry");
            Column.width('100%');
            Column.margin({ top: 16 });
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Tabs.create({ barPosition: BarPosition.Start });
            Tabs.debugLine("entry/src/main/ets/pages/TripDetail.ets(163:7)", "entry");
            Tabs.barMode(BarMode.Fixed);
            Tabs.barBackgroundColor('#FFFFFF');
            Tabs.animationDuration(300);
            Tabs.layoutWeight(1);
        }, Tabs);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            TabContent.create(() => {
                this.DayPlanList.bind(this)();
            });
            TabContent.tabBar('每日行程');
            TabContent.debugLine("entry/src/main/ets/pages/TripDetail.ets(164:9)", "entry");
        }, TabContent);
        TabContent.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            TabContent.create(() => {
                this.DestinationList.bind(this)();
            });
            TabContent.tabBar('目的地');
            TabContent.debugLine("entry/src/main/ets/pages/TripDetail.ets(169:9)", "entry");
        }, TabContent);
        TabContent.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            TabContent.create(() => {
                this.NotesSection.bind(this)();
            });
            TabContent.tabBar('备注');
            TabContent.debugLine("entry/src/main/ets/pages/TripDetail.ets(174:9)", "entry");
        }, TabContent);
        TabContent.pop();
        Tabs.pop();
        Column.pop();
    }
    DayPlanList(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/pages/TripDetail.ets(190:5)", "entry");
            Column.width('100%');
            Column.height('100%');
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.trip!.dayPlans.length === 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Column.create();
                        Column.debugLine("entry/src/main/ets/pages/TripDetail.ets(192:9)", "entry");
                        Column.width('100%');
                        Column.layoutWeight(1);
                        Column.justifyContent(FlexAlign.Center);
                    }, Column);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Image.create($r('sys.media.ohos_ic_public_empty'));
                        Image.debugLine("entry/src/main/ets/pages/TripDetail.ets(193:11)", "entry");
                        Image.width(60);
                        Image.height(60);
                        Image.fillColor('#D1D5DB');
                    }, Image);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('暂无行程安排');
                        Text.debugLine("entry/src/main/ets/pages/TripDetail.ets(197:11)", "entry");
                        Text.fontSize(14);
                        Text.fontColor('#9CA3AF');
                        Text.margin({ top: 12 });
                    }, Text);
                    Text.pop();
                    Column.pop();
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        List.create({ space: 12 });
                        List.debugLine("entry/src/main/ets/pages/TripDetail.ets(206:9)", "entry");
                        List.width('100%');
                        List.padding({ left: 16, right: 16, top: 12, bottom: 12 });
                        List.layoutWeight(1);
                    }, List);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        ForEach.create();
                        const forEachItemGenFunction = (_item, index: number) => {
                            const dayPlan = _item;
                            {
                                const itemCreation = (elmtId, isInitialRender) => {
                                    ViewStackProcessor.StartGetAccessRecordingFor(elmtId);
                                    ListItem.create(deepRenderFunction, true);
                                    if (!isInitialRender) {
                                        ListItem.pop();
                                    }
                                    ViewStackProcessor.StopGetAccessRecording();
                                };
                                const itemCreation2 = (elmtId, isInitialRender) => {
                                    ListItem.create(deepRenderFunction, true);
                                    ListItem.debugLine("entry/src/main/ets/pages/TripDetail.ets(208:13)", "entry");
                                };
                                const deepRenderFunction = (elmtId, isInitialRender) => {
                                    itemCreation(elmtId, isInitialRender);
                                    this.DayPlanCard.bind(this)(dayPlan, index);
                                    ListItem.pop();
                                };
                                this.observeComponentCreation2(itemCreation2, ListItem);
                                ListItem.pop();
                            }
                        };
                        this.forEachUpdateFunction(elmtId, this.trip!.dayPlans, forEachItemGenFunction, undefined, true, false);
                    }, ForEach);
                    ForEach.pop();
                    List.pop();
                });
            }
        }, If);
        If.pop();
        Column.pop();
    }
    DayPlanCard(dayPlan: DayPlan, index: number, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/pages/TripDetail.ets(224:5)", "entry");
            Column.width('100%');
            Column.padding(16);
            Column.backgroundColor('#FFFFFF');
            Column.borderRadius(12);
            Column.onClick(() => {
                router.pushUrl({
                    url: 'pages/DayPlanDetail',
                    params: { tripId: this.tripId, dayPlanId: dayPlan.id }
                });
            });
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.debugLine("entry/src/main/ets/pages/TripDetail.ets(225:7)", "entry");
            Row.width('100%');
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/pages/TripDetail.ets(226:9)", "entry");
            Column.alignItems(HorizontalAlign.Start);
            Column.layoutWeight(1);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(`第 ${index + 1} 天`);
            Text.debugLine("entry/src/main/ets/pages/TripDetail.ets(227:11)", "entry");
            Text.fontSize(14);
            Text.fontWeight(FontWeight.Medium);
            Text.fontColor('#6366F1');
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(dayPlan.date);
            Text.debugLine("entry/src/main/ets/pages/TripDetail.ets(231:11)", "entry");
            Text.fontSize(12);
            Text.fontColor('#9CA3AF');
            Text.margin({ top: 2 });
        }, Text);
        Text.pop();
        Column.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(`${dayPlan.todos.length} 项待办`);
            Text.debugLine("entry/src/main/ets/pages/TripDetail.ets(239:9)", "entry");
            Text.fontSize(12);
            Text.fontColor('#F59E0B');
            Text.padding({ left: 10, right: 10, top: 4, bottom: 4 });
            Text.backgroundColor('#FEF3C7');
            Text.borderRadius(12);
        }, Text);
        Text.pop();
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(dayPlan.title);
            Text.debugLine("entry/src/main/ets/pages/TripDetail.ets(248:7)", "entry");
            Text.fontSize(16);
            Text.fontWeight(FontWeight.Medium);
            Text.fontColor('#1A1A2E');
            Text.margin({ top: 12 });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (dayPlan.description) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(dayPlan.description);
                        Text.debugLine("entry/src/main/ets/pages/TripDetail.ets(255:9)", "entry");
                        Text.fontSize(13);
                        Text.fontColor('#6B7280');
                        Text.margin({ top: 6 });
                        Text.maxLines(2);
                        Text.textOverflow({ overflow: TextOverflow.Ellipsis });
                    }, Text);
                    Text.pop();
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                });
            }
        }, If);
        If.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (dayPlan.location) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Row.create();
                        Row.debugLine("entry/src/main/ets/pages/TripDetail.ets(264:9)", "entry");
                        Row.margin({ top: 8 });
                    }, Row);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Image.create({ "id": 125830173, "type": 20000, params: [], "bundleName": "com.travel.planner", "moduleName": "entry" });
                        Image.debugLine("entry/src/main/ets/pages/TripDetail.ets(265:11)", "entry");
                        Image.width(14);
                        Image.height(14);
                        Image.fillColor('#6B7280');
                    }, Image);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(dayPlan.location);
                        Text.debugLine("entry/src/main/ets/pages/TripDetail.ets(269:11)", "entry");
                        Text.fontSize(12);
                        Text.fontColor('#6B7280');
                        Text.margin({ left: 4 });
                    }, Text);
                    Text.pop();
                    Row.pop();
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                });
            }
        }, If);
        If.pop();
        Column.pop();
    }
    DestinationList(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/pages/TripDetail.ets(291:5)", "entry");
            Column.width('100%');
            Column.height('100%');
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.trip!.destinations.length === 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Column.create();
                        Column.debugLine("entry/src/main/ets/pages/TripDetail.ets(293:9)", "entry");
                        Column.width('100%');
                        Column.layoutWeight(1);
                        Column.justifyContent(FlexAlign.Center);
                    }, Column);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Image.create($r('sys.media.ohos_ic_public_empty'));
                        Image.debugLine("entry/src/main/ets/pages/TripDetail.ets(294:11)", "entry");
                        Image.width(60);
                        Image.height(60);
                        Image.fillColor('#D1D5DB');
                    }, Image);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('暂无目的地');
                        Text.debugLine("entry/src/main/ets/pages/TripDetail.ets(298:11)", "entry");
                        Text.fontSize(14);
                        Text.fontColor('#9CA3AF');
                        Text.margin({ top: 12 });
                    }, Text);
                    Text.pop();
                    Column.pop();
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        List.create({ space: 12 });
                        List.debugLine("entry/src/main/ets/pages/TripDetail.ets(307:9)", "entry");
                        List.width('100%');
                        List.padding({ left: 16, right: 16, top: 12, bottom: 12 });
                        List.layoutWeight(1);
                    }, List);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        ForEach.create();
                        const forEachItemGenFunction = _item => {
                            const dest = _item;
                            {
                                const itemCreation = (elmtId, isInitialRender) => {
                                    ViewStackProcessor.StartGetAccessRecordingFor(elmtId);
                                    ListItem.create(deepRenderFunction, true);
                                    if (!isInitialRender) {
                                        ListItem.pop();
                                    }
                                    ViewStackProcessor.StopGetAccessRecording();
                                };
                                const itemCreation2 = (elmtId, isInitialRender) => {
                                    ListItem.create(deepRenderFunction, true);
                                    ListItem.debugLine("entry/src/main/ets/pages/TripDetail.ets(309:13)", "entry");
                                };
                                const deepRenderFunction = (elmtId, isInitialRender) => {
                                    itemCreation(elmtId, isInitialRender);
                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                        Column.create();
                                        Column.debugLine("entry/src/main/ets/pages/TripDetail.ets(310:15)", "entry");
                                        Column.width('100%');
                                        Column.padding(16);
                                        Column.backgroundColor('#FFFFFF');
                                        Column.borderRadius(12);
                                    }, Column);
                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                        Row.create();
                                        Row.debugLine("entry/src/main/ets/pages/TripDetail.ets(311:17)", "entry");
                                        Row.width('100%');
                                    }, Row);
                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                        Column.create();
                                        Column.debugLine("entry/src/main/ets/pages/TripDetail.ets(312:19)", "entry");
                                        Column.alignItems(HorizontalAlign.Start);
                                        Column.layoutWeight(1);
                                    }, Column);
                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                        Text.create(dest.name);
                                        Text.debugLine("entry/src/main/ets/pages/TripDetail.ets(313:21)", "entry");
                                        Text.fontSize(16);
                                        Text.fontWeight(FontWeight.Medium);
                                        Text.fontColor('#1A1A2E');
                                    }, Text);
                                    Text.pop();
                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                        Text.create(dest.country);
                                        Text.debugLine("entry/src/main/ets/pages/TripDetail.ets(317:21)", "entry");
                                        Text.fontSize(12);
                                        Text.fontColor('#9CA3AF');
                                        Text.margin({ top: 2 });
                                    }, Text);
                                    Text.pop();
                                    Column.pop();
                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                        Text.create(`¥${dest.budget}`);
                                        Text.debugLine("entry/src/main/ets/pages/TripDetail.ets(325:19)", "entry");
                                        Text.fontSize(14);
                                        Text.fontWeight(FontWeight.Medium);
                                        Text.fontColor('#10B981');
                                    }, Text);
                                    Text.pop();
                                    Row.pop();
                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                        If.create();
                                        if (dest.description) {
                                            this.ifElseBranchUpdateFunction(0, () => {
                                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                                    Text.create(dest.description);
                                                    Text.debugLine("entry/src/main/ets/pages/TripDetail.ets(333:19)", "entry");
                                                    Text.fontSize(13);
                                                    Text.fontColor('#6B7280');
                                                    Text.margin({ top: 8 });
                                                    Text.maxLines(2);
                                                    Text.textOverflow({ overflow: TextOverflow.Ellipsis });
                                                }, Text);
                                                Text.pop();
                                            });
                                        }
                                        else {
                                            this.ifElseBranchUpdateFunction(1, () => {
                                            });
                                        }
                                    }, If);
                                    If.pop();
                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                        Row.create();
                                        Row.debugLine("entry/src/main/ets/pages/TripDetail.ets(341:17)", "entry");
                                        Row.margin({ top: 12 });
                                    }, Row);
                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                        Text.create(`${dest.startDate} - ${dest.endDate}`);
                                        Text.debugLine("entry/src/main/ets/pages/TripDetail.ets(342:19)", "entry");
                                        Text.fontSize(12);
                                        Text.fontColor('#6366F1');
                                        Text.padding({ left: 10, right: 10, top: 4, bottom: 4 });
                                        Text.backgroundColor('#EEF2FF');
                                        Text.borderRadius(8);
                                    }, Text);
                                    Text.pop();
                                    Row.pop();
                                    Column.pop();
                                    ListItem.pop();
                                };
                                this.observeComponentCreation2(itemCreation2, ListItem);
                                ListItem.pop();
                            }
                        };
                        this.forEachUpdateFunction(elmtId, this.trip!.destinations, forEachItemGenFunction);
                    }, ForEach);
                    ForEach.pop();
                    List.pop();
                });
            }
        }, If);
        If.pop();
        Column.pop();
    }
    NotesSection(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/pages/TripDetail.ets(369:5)", "entry");
            Column.width('100%');
            Column.height('100%');
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.trip!.notes) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(this.trip!.notes);
                        Text.debugLine("entry/src/main/ets/pages/TripDetail.ets(371:9)", "entry");
                        Text.fontSize(14);
                        Text.fontColor('#1A1A2E');
                        Text.width('100%');
                        Text.padding(16);
                        Text.backgroundColor('#FFFFFF');
                        Text.borderRadius(12);
                        Text.margin(16);
                    }, Text);
                    Text.pop();
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Column.create();
                        Column.debugLine("entry/src/main/ets/pages/TripDetail.ets(380:9)", "entry");
                        Column.width('100%');
                        Column.layoutWeight(1);
                        Column.justifyContent(FlexAlign.Center);
                    }, Column);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Image.create($r('sys.media.ohos_ic_public_empty'));
                        Image.debugLine("entry/src/main/ets/pages/TripDetail.ets(381:11)", "entry");
                        Image.width(60);
                        Image.height(60);
                        Image.fillColor('#D1D5DB');
                    }, Image);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('暂无备注');
                        Text.debugLine("entry/src/main/ets/pages/TripDetail.ets(385:11)", "entry");
                        Text.fontSize(14);
                        Text.fontColor('#9CA3AF');
                        Text.margin({ top: 12 });
                    }, Text);
                    Text.pop();
                    Column.pop();
                });
            }
        }, If);
        If.pop();
        Column.pop();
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
        });
    }
    rerender() {
        this.updateDirtyElements();
    }
    static getEntryName(): string {
        return "TripDetail";
    }
}
registerNamedRoute(() => new TripDetail(undefined, {}), "", { bundleName: "com.travel.planner", moduleName: "entry", pagePath: "pages/TripDetail", pageFullPath: "entry/src/main/ets/pages/TripDetail", integratedHsp: "false", moduleType: "followWithHap" });
