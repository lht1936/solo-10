if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface DayPlanDetail_Params {
    dayPlan?: DayPlan | null;
    tripId?: string;
    dayPlanId?: string;
}
import router from "@ohos:router";
import type { DayPlan } from '../model/DayPlan';
import { TodoType } from "@bundle:com.travel.planner/entry/ets/model/TodoItem";
import type { TodoItem } from "@bundle:com.travel.planner/entry/ets/model/TodoItem";
import { tripService } from "@bundle:com.travel.planner/entry/ets/service/TripService";
class DayPlanDetail extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.__dayPlan = new ObservedPropertyObjectPU(null, this, "dayPlan");
        this.__tripId = new ObservedPropertySimplePU('', this, "tripId");
        this.__dayPlanId = new ObservedPropertySimplePU('', this, "dayPlanId");
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: DayPlanDetail_Params) {
        if (params.dayPlan !== undefined) {
            this.dayPlan = params.dayPlan;
        }
        if (params.tripId !== undefined) {
            this.tripId = params.tripId;
        }
        if (params.dayPlanId !== undefined) {
            this.dayPlanId = params.dayPlanId;
        }
    }
    updateStateVars(params: DayPlanDetail_Params) {
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__dayPlan.purgeDependencyOnElmtId(rmElmtId);
        this.__tripId.purgeDependencyOnElmtId(rmElmtId);
        this.__dayPlanId.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__dayPlan.aboutToBeDeleted();
        this.__tripId.aboutToBeDeleted();
        this.__dayPlanId.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private __dayPlan: ObservedPropertyObjectPU<DayPlan | null>;
    get dayPlan() {
        return this.__dayPlan.get();
    }
    set dayPlan(newValue: DayPlan | null) {
        this.__dayPlan.set(newValue);
    }
    private __tripId: ObservedPropertySimplePU<string>;
    get tripId() {
        return this.__tripId.get();
    }
    set tripId(newValue: string) {
        this.__tripId.set(newValue);
    }
    private __dayPlanId: ObservedPropertySimplePU<string>;
    get dayPlanId() {
        return this.__dayPlanId.get();
    }
    set dayPlanId(newValue: string) {
        this.__dayPlanId.set(newValue);
    }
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
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/pages/DayPlanDetail.ets(75:5)", "entry");
            Column.width('100%');
            Column.height('100%');
            Column.backgroundColor('#F5F6FA');
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.dayPlan) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.Header.bind(this)();
                    this.DayInfo.bind(this)();
                    this.TodoList.bind(this)();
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
            Row.debugLine("entry/src/main/ets/pages/DayPlanDetail.ets(89:5)", "entry");
            Row.width('100%');
            Row.padding({ left: 16, right: 16, top: 16, bottom: 16 });
            Row.backgroundColor('#FFFFFF');
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Button.createWithChild();
            Button.debugLine("entry/src/main/ets/pages/DayPlanDetail.ets(90:7)", "entry");
            Button.backgroundColor(Color.Transparent);
            Button.onClick(() => {
                router.back();
            });
        }, Button);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Image.create($r('sys.media.ohos_ic_public_back'));
            Image.debugLine("entry/src/main/ets/pages/DayPlanDetail.ets(91:9)", "entry");
            Image.width(24);
            Image.height(24);
            Image.fillColor('#1A1A2E');
        }, Image);
        Button.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.dayPlan!.title);
            Text.debugLine("entry/src/main/ets/pages/DayPlanDetail.ets(101:7)", "entry");
            Text.fontSize(20);
            Text.fontWeight(FontWeight.Bold);
            Text.fontColor('#1A1A2E');
            Text.layoutWeight(1);
            Text.textAlign(TextAlign.Center);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Button.createWithChild();
            Button.debugLine("entry/src/main/ets/pages/DayPlanDetail.ets(108:7)", "entry");
            Button.backgroundColor(Color.Transparent);
        }, Button);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Image.create({ "id": 125830841, "type": 20000, params: [], "bundleName": "com.travel.planner", "moduleName": "entry" });
            Image.debugLine("entry/src/main/ets/pages/DayPlanDetail.ets(109:9)", "entry");
            Image.width(24);
            Image.height(24);
            Image.fillColor('#1A1A2E');
        }, Image);
        Button.pop();
        Row.pop();
    }
    DayInfo(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/pages/DayPlanDetail.ets(123:5)", "entry");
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
            Row.debugLine("entry/src/main/ets/pages/DayPlanDetail.ets(124:7)", "entry");
            Row.width('100%');
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/pages/DayPlanDetail.ets(125:9)", "entry");
            Column.alignItems(HorizontalAlign.Start);
            Column.layoutWeight(1);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('日期');
            Text.debugLine("entry/src/main/ets/pages/DayPlanDetail.ets(126:11)", "entry");
            Text.fontSize(12);
            Text.fontColor('#9CA3AF');
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.dayPlan!.date);
            Text.debugLine("entry/src/main/ets/pages/DayPlanDetail.ets(129:11)", "entry");
            Text.fontSize(16);
            Text.fontWeight(FontWeight.Medium);
            Text.fontColor('#1A1A2E');
        }, Text);
        Text.pop();
        Column.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.dayPlan!.startTime && this.dayPlan!.endTime) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Column.create();
                        Column.debugLine("entry/src/main/ets/pages/DayPlanDetail.ets(138:11)", "entry");
                        Column.alignItems(HorizontalAlign.Start);
                        Column.layoutWeight(1);
                    }, Column);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('时间');
                        Text.debugLine("entry/src/main/ets/pages/DayPlanDetail.ets(139:13)", "entry");
                        Text.fontSize(12);
                        Text.fontColor('#9CA3AF');
                    }, Text);
                    Text.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(`${this.dayPlan!.startTime} - ${this.dayPlan!.endTime}`);
                        Text.debugLine("entry/src/main/ets/pages/DayPlanDetail.ets(142:13)", "entry");
                        Text.fontSize(16);
                        Text.fontWeight(FontWeight.Medium);
                        Text.fontColor('#1A1A2E');
                    }, Text);
                    Text.pop();
                    Column.pop();
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                });
            }
        }, If);
        If.pop();
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.dayPlan!.location) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Divider.create();
                        Divider.debugLine("entry/src/main/ets/pages/DayPlanDetail.ets(154:9)", "entry");
                        Divider.color('#E5E7EB');
                        Divider.margin({ top: 12, bottom: 12 });
                    }, Divider);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Row.create();
                        Row.debugLine("entry/src/main/ets/pages/DayPlanDetail.ets(158:9)", "entry");
                        Row.width('100%');
                    }, Row);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Image.create({ "id": 125830173, "type": 20000, params: [], "bundleName": "com.travel.planner", "moduleName": "entry" });
                        Image.debugLine("entry/src/main/ets/pages/DayPlanDetail.ets(159:11)", "entry");
                        Image.width(18);
                        Image.height(18);
                        Image.fillColor('#6366F1');
                    }, Image);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(this.dayPlan!.location);
                        Text.debugLine("entry/src/main/ets/pages/DayPlanDetail.ets(163:11)", "entry");
                        Text.fontSize(14);
                        Text.fontColor('#6B7280');
                        Text.margin({ left: 8 });
                        Text.layoutWeight(1);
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
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.dayPlan!.transportMode) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Row.create();
                        Row.debugLine("entry/src/main/ets/pages/DayPlanDetail.ets(173:9)", "entry");
                        Row.width('100%');
                        Row.margin({ top: 8 });
                    }, Row);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Image.create($r('sys.media.ohos_ic_public_heart'));
                        Image.debugLine("entry/src/main/ets/pages/DayPlanDetail.ets(174:11)", "entry");
                        Image.width(18);
                        Image.height(18);
                        Image.fillColor('#F59E0B');
                    }, Image);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(this.dayPlan!.transportMode);
                        Text.debugLine("entry/src/main/ets/pages/DayPlanDetail.ets(178:11)", "entry");
                        Text.fontSize(14);
                        Text.fontColor('#6B7280');
                        Text.margin({ left: 8 });
                        Text.layoutWeight(1);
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
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.dayPlan!.description) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Divider.create();
                        Divider.debugLine("entry/src/main/ets/pages/DayPlanDetail.ets(189:9)", "entry");
                        Divider.color('#E5E7EB');
                        Divider.margin({ top: 12, bottom: 12 });
                    }, Divider);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('行程描述');
                        Text.debugLine("entry/src/main/ets/pages/DayPlanDetail.ets(193:9)", "entry");
                        Text.fontSize(12);
                        Text.fontColor('#9CA3AF');
                        Text.width('100%');
                        Text.margin({ bottom: 8 });
                    }, Text);
                    Text.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(this.dayPlan!.description);
                        Text.debugLine("entry/src/main/ets/pages/DayPlanDetail.ets(199:9)", "entry");
                        Text.fontSize(14);
                        Text.fontColor('#1A1A2E');
                        Text.width('100%');
                        Text.lineHeight(22);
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
            if (this.dayPlan!.notes) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Divider.create();
                        Divider.debugLine("entry/src/main/ets/pages/DayPlanDetail.ets(207:9)", "entry");
                        Divider.color('#E5E7EB');
                        Divider.margin({ top: 12, bottom: 12 });
                    }, Divider);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('备注');
                        Text.debugLine("entry/src/main/ets/pages/DayPlanDetail.ets(211:9)", "entry");
                        Text.fontSize(12);
                        Text.fontColor('#9CA3AF');
                        Text.width('100%');
                        Text.margin({ bottom: 8 });
                    }, Text);
                    Text.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(this.dayPlan!.notes);
                        Text.debugLine("entry/src/main/ets/pages/DayPlanDetail.ets(217:9)", "entry");
                        Text.fontSize(14);
                        Text.fontColor('#6B7280');
                        Text.width('100%');
                        Text.lineHeight(22);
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
        Column.pop();
    }
    TodoList(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/pages/DayPlanDetail.ets(239:5)", "entry");
            Column.width('100%');
            Column.margin({ top: 16 });
            Column.layoutWeight(1);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.debugLine("entry/src/main/ets/pages/DayPlanDetail.ets(240:7)", "entry");
            Row.width('100%');
            Row.padding({ left: 16, right: 16 });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('待办事项');
            Text.debugLine("entry/src/main/ets/pages/DayPlanDetail.ets(241:9)", "entry");
            Text.fontSize(18);
            Text.fontWeight(FontWeight.Medium);
            Text.fontColor('#1A1A2E');
            Text.layoutWeight(1);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(`${this.dayPlan!.todos.filter(t => t.isCompleted).length}/${this.dayPlan!.todos.length}`);
            Text.debugLine("entry/src/main/ets/pages/DayPlanDetail.ets(247:9)", "entry");
            Text.fontSize(14);
            Text.fontColor('#6B7280');
        }, Text);
        Text.pop();
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.dayPlan!.todos.length === 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Column.create();
                        Column.debugLine("entry/src/main/ets/pages/DayPlanDetail.ets(255:9)", "entry");
                        Column.width('100%');
                        Column.layoutWeight(1);
                        Column.justifyContent(FlexAlign.Center);
                    }, Column);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Image.create($r('sys.media.ohos_ic_public_empty'));
                        Image.debugLine("entry/src/main/ets/pages/DayPlanDetail.ets(256:11)", "entry");
                        Image.width(60);
                        Image.height(60);
                        Image.fillColor('#D1D5DB');
                    }, Image);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('暂无待办事项');
                        Text.debugLine("entry/src/main/ets/pages/DayPlanDetail.ets(260:11)", "entry");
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
                        List.debugLine("entry/src/main/ets/pages/DayPlanDetail.ets(269:9)", "entry");
                        List.width('100%');
                        List.padding({ left: 16, right: 16, top: 12, bottom: 12 });
                        List.layoutWeight(1);
                    }, List);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        ForEach.create();
                        const forEachItemGenFunction = _item => {
                            const todo = _item;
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
                                    ListItem.debugLine("entry/src/main/ets/pages/DayPlanDetail.ets(271:13)", "entry");
                                };
                                const deepRenderFunction = (elmtId, isInitialRender) => {
                                    itemCreation(elmtId, isInitialRender);
                                    this.TodoCard.bind(this)(todo);
                                    ListItem.pop();
                                };
                                this.observeComponentCreation2(itemCreation2, ListItem);
                                ListItem.pop();
                            }
                        };
                        this.forEachUpdateFunction(elmtId, this.dayPlan!.todos, forEachItemGenFunction);
                    }, ForEach);
                    ForEach.pop();
                    List.pop();
                });
            }
        }, If);
        If.pop();
        Column.pop();
    }
    TodoCard(todo: TodoItem, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.debugLine("entry/src/main/ets/pages/DayPlanDetail.ets(288:5)", "entry");
            Row.width('100%');
            Row.padding(16);
            Row.backgroundColor('#FFFFFF');
            Row.borderRadius(12);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Button.createWithChild();
            Button.debugLine("entry/src/main/ets/pages/DayPlanDetail.ets(289:7)", "entry");
            Button.width(24);
            Button.height(24);
            Button.backgroundColor(todo.isCompleted ? '#10B981' : '#FFFFFF');
            Button.border({ width: 2, color: todo.isCompleted ? '#10B981' : '#D1D5DB' });
            Button.borderRadius(12);
            Button.onClick(() => {
                tripService.toggleTodoCompletion(this.tripId, this.dayPlanId, todo.id);
                this.loadDayPlan();
            });
        }, Button);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (todo.isCompleted) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Image.create($r('sys.media.ohos_ic_public_select'));
                        Image.debugLine("entry/src/main/ets/pages/DayPlanDetail.ets(291:11)", "entry");
                        Image.width(20);
                        Image.height(20);
                        Image.fillColor('#FFFFFF');
                    }, Image);
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                });
            }
        }, If);
        If.pop();
        Button.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/pages/DayPlanDetail.ets(307:7)", "entry");
            Column.alignItems(HorizontalAlign.Start);
            Column.layoutWeight(1);
            Column.margin({ left: 12 });
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(todo.title);
            Text.debugLine("entry/src/main/ets/pages/DayPlanDetail.ets(308:9)", "entry");
            Text.fontSize(15);
            Text.fontWeight(FontWeight.Medium);
            Text.fontColor(todo.isCompleted ? '#9CA3AF' : '#1A1A2E');
            Text.decoration({ type: todo.isCompleted ? TextDecorationType.LineThrough : TextDecorationType.None });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.debugLine("entry/src/main/ets/pages/DayPlanDetail.ets(314:9)", "entry");
            Row.margin({ top: 6 });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.getTodoTypeName(todo.type));
            Text.debugLine("entry/src/main/ets/pages/DayPlanDetail.ets(315:11)", "entry");
            Text.fontSize(11);
            Text.fontColor(this.getTodoTypeColor(todo.type));
            Text.padding({ left: 8, right: 8, top: 2, bottom: 2 });
            Text.backgroundColor(this.getTodoTypeBgColor(todo.type));
            Text.borderRadius(8);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (todo.price > 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(`¥${todo.price}`);
                        Text.debugLine("entry/src/main/ets/pages/DayPlanDetail.ets(323:13)", "entry");
                        Text.fontSize(12);
                        Text.fontColor('#10B981');
                        Text.margin({ left: 8 });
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
            if (todo.dueDate) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(todo.dueDate);
                        Text.debugLine("entry/src/main/ets/pages/DayPlanDetail.ets(330:13)", "entry");
                        Text.fontSize(11);
                        Text.fontColor('#9CA3AF');
                        Text.margin({ left: 8 });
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
        Column.pop();
        Row.pop();
    }
    rerender() {
        this.updateDirtyElements();
    }
    static getEntryName(): string {
        return "DayPlanDetail";
    }
}
registerNamedRoute(() => new DayPlanDetail(undefined, {}), "", { bundleName: "com.travel.planner", moduleName: "entry", pagePath: "pages/DayPlanDetail", pageFullPath: "entry/src/main/ets/pages/DayPlanDetail", integratedHsp: "false", moduleType: "followWithHap" });
