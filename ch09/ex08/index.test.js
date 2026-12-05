import { describe, it, expect } from "vitest";
import { Action, AlarmClock, State } from "./index.js";

describe("AlarmClockState", () => {
  it.each([
    [State.NORMAL, "setAlarm", Action.NONE, State.ALARM_SET],
    [State.NORMAL, "cancelAlarm", Action.NONE, State.NORMAL],
    [State.NORMAL, "reachedToAlarmTime", Action.NONE, State.NORMAL],
    [State.NORMAL, "snooze", Action.NONE, State.NORMAL],
    [State.NORMAL, "elapseSnoozeTime", Action.NONE, State.NORMAL],
    [State.ALARM_SET, "setAlarm", Action.NONE, State.ALARM_SET],
    [State.ALARM_SET, "cancelAlarm", Action.NONE, State.NORMAL],
    [
      State.ALARM_SET,
      "reachedToAlarmTime",
      Action.SOUND_ALARM,
      State.ALARM_SOUNDING,
    ],
    [State.ALARM_SET, "snooze", Action.NONE, State.ALARM_SET],
    [State.ALARM_SET, "elapseSnoozeTime", Action.NONE, State.ALARM_SET],
    [State.ALARM_SOUNDING, "setAlarm", Action.NONE, State.ALARM_SOUNDING],
    [State.ALARM_SOUNDING, "cancelAlarm", Action.STOP_ALARM, State.NORMAL],
    [
      State.ALARM_SOUNDING,
      "reachedToAlarmTime",
      Action.NONE,
      State.ALARM_SOUNDING,
    ],
    [State.ALARM_SOUNDING, "snooze", Action.STOP_ALARM, State.SNOOZING],
    [
      State.ALARM_SOUNDING,
      "elapseSnoozeTime",
      Action.NONE,
      State.ALARM_SOUNDING,
    ],
    [State.SNOOZING, "setAlarm", Action.NONE, State.SNOOZING],
    [State.SNOOZING, "cancelAlarm", Action.NONE, State.NORMAL],
    [State.SNOOZING, "reachedToAlarmTime", Action.NONE, State.SNOOZING],
    [State.SNOOZING, "snooze", Action.NONE, State.SNOOZING],
    [
      State.SNOOZING,
      "elapseSnoozeTime",
      Action.SOUND_ALARM,
      State.ALARM_SOUNDING,
    ],
  ])("%o %s %o %o", (state, method, action, next) => {
    const result = state[method]();
    expect(result.action).toBe(action);
    expect(result.next).toBe(next);
  });
});

describe("AlarmClock", () => {
  it("setAlarm -> reachedToAlarmTime -> cancelAlarm", () => {
    const clock = new AlarmClock();
    const action = [];
    action.push(clock.setAlarm());
    action.push(clock.reachedToAlarmTime());
    action.push(clock.cancelAlarm());

    expect(action).toEqual([
      Action.NONE,
      Action.SOUND_ALARM,
      Action.STOP_ALARM,
    ]);
  });

  it("setAlarm -> reachedToAlarmTime -> snooze -> elapseSnoozeTime -> cancelAlarm", () => {
    const clock = new AlarmClock();
    const action = [];
    action.push(clock.setAlarm());
    action.push(clock.reachedToAlarmTime());
    action.push(clock.snooze());
    action.push(clock.elapseSnoozeTime());
    action.push(clock.cancelAlarm());

    expect(action).toEqual([
      Action.NONE,
      Action.SOUND_ALARM,
      Action.STOP_ALARM,
      Action.SOUND_ALARM,
      Action.STOP_ALARM,
    ]);
  });
});
