if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface Index_Params {
    trips?: Trip[];
    searchQuery?: string;
}
import router from "@ohos:router";
import type { Trip } from '../model/Trip';
import type { Destination } from '../model/Destination';
import { tripService } from "@bundle:com.travel.planner/entry/ets/service/TripService";
class Index extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.__trips = new ObservedPropertyObjectPU([], this, "trips");
        this.__searchQuery = new ObservedPropertySimplePU('', this, "searchQuery");
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: Index_Params) {
        if (params.trips !== undefined) {
            this.trips = params.trips;
        }
        if (params.searchQuery !== undefined) {
            this.searchQuery = params.searchQuery;
        }
    }
    updateStateVars(params: Index_Params) {
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__trips.purgeDependencyOnElmtId(rmElmtId);
        this.__searchQuery.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__trips.aboutToBeDeleted();
        this.__searchQuery.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private __trips: ObservedPropertyObjectPU<Trip[]>;
    get trips() {
        return this.__trips.get();
    }
    set trips(newValue: Trip[]) {
        this.__trips.set(newValue);
    }
    private __searchQuery: ObservedPropertySimplePU<string>;
    get searchQuery() {
        return this.__searchQuery.get();
    }
    set searchQuery(newValue: string) {
        this.__searchQuery.set(newValue);
    }
    aboutToAppear(): void {
        this.loadTrips();
    }
    loadTrips(): void {
        this.trips = tripService.getAllTrips();
    }
    initialRender(): void {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/pages/Index.ets(30:5)", "entry");
            Column.width('100%');
            Column.height('100%');
            Column.backgroundColor('#F5F6FA');
        }, Column);
        this.Header.bind(this)();
        this.SearchBar.bind(this)();
        this.TripList.bind(this)();
        this.AddButton.bind(this)();
        Column.pop();
    }
    Header(parent = null): void {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/pages/Index.ets(43:5)", "entry");
            Column.width('100%');
            Column.padding({ top: 20, bottom: 20, left: 20, right: 20 });
            Column.backgroundColor('#FFFFFF');
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('旅行规划');
            Text.debugLine("entry/src/main/ets/pages/Index.ets(44:7)", "entry");
            Text.fontSize(28);
            Text.fontWeight(FontWeight.Bold);
            Text.fontColor('#1A1A2E');
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('管理你的精彩旅程');
            Text.debugLine("entry/src/main/ets/pages/Index.ets(48:7)", "entry");
            Text.fontSize(14);
            Text.fontColor('#6B7280');
            Text.margin({ top: 4 });
        }, Text);
        Text.pop();
        Column.pop();
    }
    SearchBar(parent = null): void {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.debugLine("entry/src/main/ets/pages/Index.ets(60:5)", "entry");
            Row.width('90%');
            Row.height(48);
            Row.padding({ left: 16, right: 16 });
            Row.backgroundColor('#FFFFFF');
            Row.borderRadius(12);
            Row.shadow({
                radius: 8,
                color: '#1A000000',
                offsetX: 0,
                offsetY: 2
            });
            Row.margin({ top: 16, bottom: 16 });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('🔍');
            Text.debugLine("entry/src/main/ets/pages/Index.ets(61:7)", "entry");
            Text.fontSize(20);
            Text.margin({ right: 10 });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            TextInput.create({ placeholder: '搜索旅行计划...' });
            TextInput.debugLine("entry/src/main/ets/pages/Index.ets(65:7)", "entry");
            TextInput.layoutWeight(1);
            TextInput.backgroundColor(Color.Transparent);
            TextInput.fontSize(16);
            TextInput.onChange((value: string): void => {
                this.searchQuery = value;
            });
        }, TextInput);
        Row.pop();
    }
    TripList(parent = null): void {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.filteredTrips.length === 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Column.create();
                        Column.debugLine("entry/src/main/ets/pages/Index.ets(90:7)", "entry");
                        Column.width('100%');
                        Column.layoutWeight(1);
                        Column.justifyContent(FlexAlign.Center);
                    }, Column);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('📭');
                        Text.debugLine("entry/src/main/ets/pages/Index.ets(91:9)", "entry");
                        Text.fontSize(60);
                    }, Text);
                    Text.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('暂无旅行计划');
                        Text.debugLine("entry/src/main/ets/pages/Index.ets(93:9)", "entry");
                        Text.fontSize(16);
                        Text.fontColor('#9CA3AF');
                        Text.margin({ top: 16 });
                    }, Text);
                    Text.pop();
                    Column.pop();
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        List.create({ space: 16 });
                        List.debugLine("entry/src/main/ets/pages/Index.ets(102:7)", "entry");
                        List.width('90%');
                        List.layoutWeight(1);
                        List.padding({ top: 8, bottom: 8 });
                    }, List);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        ForEach.create();
                        const forEachItemGenFunction = _item => {
                            const trip = _item;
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
                                    ListItem.debugLine("entry/src/main/ets/pages/Index.ets(104:11)", "entry");
                                };
                                const deepRenderFunction = (elmtId, isInitialRender) => {
                                    itemCreation(elmtId, isInitialRender);
                                    this.TripCard.bind(this)(trip);
                                    ListItem.pop();
                                };
                                this.observeComponentCreation2(itemCreation2, ListItem);
                                ListItem.pop();
                            }
                        };
                        this.forEachUpdateFunction(elmtId, this.filteredTrips, forEachItemGenFunction);
                    }, ForEach);
                    ForEach.pop();
                    List.pop();
                });
            }
        }, If);
        If.pop();
    }
    TripCard(trip: Trip, parent = null): void {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/pages/Index.ets(117:5)", "entry");
            Column.width('100%');
            Column.padding(16);
            Column.backgroundColor('#FFFFFF');
            Column.borderRadius(16);
            Column.shadow({
                radius: 8,
                color: '#1A000000',
                offsetX: 0,
                offsetY: 2
            });
            Column.onClick((): void => {
                router.pushUrl({
                    url: 'pages/TripDetail',
                    params: { tripId: trip.id }
                });
            });
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.debugLine("entry/src/main/ets/pages/Index.ets(118:7)", "entry");
            Row.width('100%');
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/pages/Index.ets(119:9)", "entry");
            Column.alignItems(HorizontalAlign.Start);
            Column.layoutWeight(1);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(trip.name);
            Text.debugLine("entry/src/main/ets/pages/Index.ets(120:11)", "entry");
            Text.fontSize(18);
            Text.fontWeight(FontWeight.Medium);
            Text.fontColor('#1A1A2E');
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(`${trip.startDate} - ${trip.endDate}`);
            Text.debugLine("entry/src/main/ets/pages/Index.ets(124:11)", "entry");
            Text.fontSize(13);
            Text.fontColor('#6B7280');
            Text.margin({ top: 4 });
        }, Text);
        Text.pop();
        Column.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/pages/Index.ets(132:9)", "entry");
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(`${trip.destinations.length} 个目的地`);
            Text.debugLine("entry/src/main/ets/pages/Index.ets(133:11)", "entry");
            Text.fontSize(12);
            Text.fontColor('#FFFFFF');
            Text.padding({ left: 10, right: 10, top: 4, bottom: 4 });
            Text.backgroundColor('#6366F1');
            Text.borderRadius(20);
        }, Text);
        Text.pop();
        Column.pop();
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (trip.destinations.length > 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Row.create();
                        Row.debugLine("entry/src/main/ets/pages/Index.ets(144:9)", "entry");
                        Row.width('100%');
                        Row.margin({ top: 12 });
                    }, Row);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        ForEach.create();
                        const forEachItemGenFunction = _item => {
                            const dest = _item;
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Text.create(dest.name);
                                Text.debugLine("entry/src/main/ets/pages/Index.ets(146:13)", "entry");
                                Text.fontSize(12);
                                Text.fontColor('#6B7280');
                                Text.padding({ left: 8, right: 8, top: 4, bottom: 4 });
                                Text.backgroundColor('#F3F4F6');
                                Text.borderRadius(8);
                                Text.margin({ right: 8 });
                            }, Text);
                            Text.pop();
                        };
                        this.forEachUpdateFunction(elmtId, trip.destinations.slice(0, 3), forEachItemGenFunction);
                    }, ForEach);
                    ForEach.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        If.create();
                        if (trip.destinations.length > 3) {
                            this.ifElseBranchUpdateFunction(0, () => {
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    Text.create(`+${trip.destinations.length - 3}`);
                                    Text.debugLine("entry/src/main/ets/pages/Index.ets(155:13)", "entry");
                                    Text.fontSize(12);
                                    Text.fontColor('#6B7280');
                                    Text.padding({ left: 8, right: 8, top: 4, bottom: 4 });
                                    Text.backgroundColor('#F3F4F6');
                                    Text.borderRadius(8);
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
                    Row.pop();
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
            Row.debugLine("entry/src/main/ets/pages/Index.ets(167:7)", "entry");
            Row.width('100%');
            Row.margin({ top: 16 });
            Row.justifyContent(FlexAlign.Start);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/pages/Index.ets(168:9)", "entry");
            Column.alignItems(HorizontalAlign.Start);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('预算');
            Text.debugLine("entry/src/main/ets/pages/Index.ets(169:11)", "entry");
            Text.fontSize(12);
            Text.fontColor('#9CA3AF');
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(`¥${trip.totalBudget}`);
            Text.debugLine("entry/src/main/ets/pages/Index.ets(172:11)", "entry");
            Text.fontSize(16);
            Text.fontWeight(FontWeight.Medium);
            Text.fontColor('#10B981');
        }, Text);
        Text.pop();
        Column.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/pages/Index.ets(179:9)", "entry");
            Column.alignItems(HorizontalAlign.Start);
            Column.margin({ left: 32 });
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('行程天数');
            Text.debugLine("entry/src/main/ets/pages/Index.ets(180:11)", "entry");
            Text.fontSize(12);
            Text.fontColor('#9CA3AF');
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(`${trip.dayPlans.length} 天`);
            Text.debugLine("entry/src/main/ets/pages/Index.ets(183:11)", "entry");
            Text.fontSize(16);
            Text.fontWeight(FontWeight.Medium);
            Text.fontColor('#6366F1');
        }, Text);
        Text.pop();
        Column.pop();
        Row.pop();
        Column.pop();
    }
    AddButton(parent = null): void {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Button.createWithChild();
            Button.debugLine("entry/src/main/ets/pages/Index.ets(215:5)", "entry");
            Button.width(56);
            Button.height(56);
            Button.backgroundColor('#6366F1');
            Button.borderRadius(28);
            Button.shadow({
                radius: 12,
                color: '#406366F1',
                offsetX: 0,
                offsetY: 4
            });
            Button.position({ x: '80%', y: '85%' });
            Button.onClick((): void => {
                this.showCreateTripDialog();
            });
        }, Button);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('+');
            Text.debugLine("entry/src/main/ets/pages/Index.ets(216:7)", "entry");
            Text.fontSize(24);
            Text.fontColor('#FFFFFF');
        }, Text);
        Text.pop();
        Button.pop();
    }
    showCreateTripDialog(): void {
        AlertDialog.show({
            title: '创建新旅行',
            message: '功能开发中，敬请期待！',
            confirm: {
                value: '确定',
                action: (): void => {
                }
            }
        });
    }
    rerender() {
        this.updateDirtyElements();
    }
    static getEntryName(): string {
        return "Index";
    }
}
registerNamedRoute(() => new Index(undefined, {}), "", { bundleName: "com.travel.planner", moduleName: "entry", pagePath: "pages/Index", pageFullPath: "entry/src/main/ets/pages/Index", integratedHsp: "false", moduleType: "followWithHap" });
