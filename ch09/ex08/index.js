// イベント時に発生するアクション
export const Action = Object.freeze({
  NONE: Symbol("none"), // 何もしない
  SOUND_ALARM: Symbol("soundAlarm"), // アラームを鳴らす
  STOP_ALARM: Symbol("stopAlarm"), // アラームを止める
});

export class AlarmClockState {
  setAlarm() {
    return { action: Action.NONE, next: this };
  }

  cancelAlarm() {
    return { action: Action.NONE, next: this };
  }

  reachedToAlarmTime() {
    return { action: Action.NONE, next: this };
  }

  snooze() {
    return { action: Action.NONE, next: this };
  }

  elapseSnoozeTime() {
    return { action: Action.NONE, next: this };
  }
}

export class AlarmClock {
  #state;

  constructor() {
    this.#state = State.NORMAL;
  }

  setAlarm() {
    const { action, next } = this.#state.setAlarm();
    this.#state = next;
    return action;
  }

  cancelAlarm() {
    const { action, next } = this.#state.cancelAlarm();
    this.#state = next;
    return action;
  }

  reachedToAlarmTime() {
    const { action, next } = this.#state.reachedToAlarmTime();
    this.#state = next;
    return action;
  }

  snooze() {
    const { action, next } = this.#state.snooze();
    this.#state = next;
    return action;
  }

  elapseSnoozeTime() {
    const { action, next } = this.#state.elapseSnoozeTime();
    this.#state = next;
    return action;
  }
}

export class Normal extends AlarmClockState {
  setAlarm() {
    return { action: Action.NONE, next: State.ALARM_SET };
  }
}

export class AlarmSet extends AlarmClockState {
  cancelAlarm() {
    return { action: Action.NONE, next: State.NORMAL };
  }

  reachedToAlarmTime() {
    return { action: Action.SOUND_ALARM, next: State.ALARM_SOUNDING };
  }
}

export class AlarmSounding extends AlarmClockState {
  cancelAlarm() {
    return { action: Action.STOP_ALARM, next: State.NORMAL };
  }

  snooze() {
    return { action: Action.STOP_ALARM, next: State.SNOOZING };
  }
}

export class Snoozing extends AlarmClockState {
  cancelAlarm() {
    return { action: Action.NONE, next: State.NORMAL };
  }

  elapseSnoozeTime() {
    return { action: Action.SOUND_ALARM, next: State.ALARM_SOUNDING };
  }
}

// 目覚まし時計の状態
export const State = Object.freeze({
  NORMAL: new Normal(), // 通常
  ALARM_SET: new AlarmSet(), // アラームセット中
  ALARM_SOUNDING: new AlarmSounding(), // アラーム鳴動中
  SNOOZING: new Snoozing(), // スヌーズ中
});
