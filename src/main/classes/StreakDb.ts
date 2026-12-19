import { app } from 'electron';
import path from 'path';
import fs from 'fs';
import { generateRandomId } from '../utils/generateRandomId';

export type StreakHistoryType = {
  [id: string]: { history: number[]; name?: string | null };
};

class StreakDb {
  private userDataPath = app.getPath('userData');

  private savedStreakCounterPath = path.join(
    this.userDataPath,
    'sonyaTodo',
    'streak_counter_config',
  );

  public async getStreakCounter(id: string) {
    const status = fs.existsSync(this.savedStreakCounterPath);

    if (status) {
      const oldSettings = fs.readFileSync(this.savedStreakCounterPath, 'utf-8');

      const parsed: StreakHistoryType = JSON.parse(oldSettings);

      return parsed[id];
    } else {
      fs.writeFileSync(
        this.savedStreakCounterPath,
        JSON.stringify({ [id]: { history: [] } }),
        'utf-8',
      );

      return { history: [Date.now()] };
    }
  }

  public async setStreakCounter(id: string) {
    const status = fs.existsSync(this.savedStreakCounterPath);

    if (status) {
      const oldSettings = fs.readFileSync(this.savedStreakCounterPath, 'utf-8');

      const parsed: StreakHistoryType = JSON.parse(oldSettings);

      parsed[id].history.push(Date.now());
      fs.writeFileSync(
        this.savedStreakCounterPath,
        JSON.stringify(parsed),
        'utf-8',
      );
      return parsed[id];
    } else {
      const parsed = { [id]: { history: [Date.now()] } };
      fs.writeFileSync(
        this.savedStreakCounterPath,
        JSON.stringify(parsed),
        'utf-8',
      );

      return parsed[id];
    }
  }

  public async getStreakIds() {
    const status = fs.existsSync(this.savedStreakCounterPath);

    if (!status) {
      return [];
    }

    const oldSettings = fs.readFileSync(this.savedStreakCounterPath, 'utf-8');

    const parsed: StreakHistoryType = JSON.parse(oldSettings);

    return Object.keys(parsed);
  }

  public async addStreakHistory() {
    const status = fs.existsSync(this.savedStreakCounterPath);

    const id = generateRandomId();

    if (!status) {
      fs.writeFileSync(
        this.savedStreakCounterPath,
        JSON.stringify({ [id]: { history: [] } }),
        'utf-8',
      );

      const oldSettings = fs.readFileSync(this.savedStreakCounterPath, 'utf-8');

      const parsed: StreakHistoryType = JSON.parse(oldSettings);

      return Object.keys(parsed);
    }

    const oldSettings = fs.readFileSync(this.savedStreakCounterPath, 'utf-8');

    const parsed: StreakHistoryType = JSON.parse(oldSettings);

    const newParsed: StreakHistoryType = { ...parsed, [id]: { history: [] } };

    fs.writeFileSync(
      this.savedStreakCounterPath,
      JSON.stringify(newParsed),
      'utf-8',
    );

    return Object.keys(newParsed);
  }

  public async removeStreakHistory(id: string) {
    const status = fs.existsSync(this.savedStreakCounterPath);

    if (!status) {
      return;
    }

    const oldSettings = fs.readFileSync(this.savedStreakCounterPath, 'utf-8');

    const parsed: StreakHistoryType = JSON.parse(oldSettings);

    const keys = Object.keys(parsed).filter((key) => key !== id);

    const newParsed: StreakHistoryType = {};

    for (let i = 0; i < keys.length; ++i) {
      const key = keys[i];

      newParsed[key] = parsed[key];
    }

    fs.writeFileSync(
      this.savedStreakCounterPath,
      JSON.stringify(newParsed),
      'utf-8',
    );

    return Object.keys(newParsed);
  }

  public async removeSpecificStreakHistory(id: string, date: number) {
    const status = fs.existsSync(this.savedStreakCounterPath);

    if (!status) {
      return;
    }

    const oldSettings = fs.readFileSync(this.savedStreakCounterPath, 'utf-8');

    const parsed: StreakHistoryType = JSON.parse(oldSettings);

    const keys = Object.keys(parsed);

    const newParsed: StreakHistoryType = {};

    for (let i = 0; i < keys.length; ++i) {
      const key = keys[i];

      if (key === id) {
        newParsed[key] = parsed[key];
        newParsed[key].history = parsed[key].history.filter((d) => d !== date);
      } else {
        newParsed[key] = parsed[key];
      }
    }

    fs.writeFileSync(
      this.savedStreakCounterPath,
      JSON.stringify(newParsed),
      'utf-8',
    );

    return newParsed[id];
  }

  public async setName(id: string, name: string) {
    const status = fs.existsSync(this.savedStreakCounterPath);

    if (!status) return;

    const oldSettings = fs.readFileSync(this.savedStreakCounterPath, 'utf-8');

    const parsed: StreakHistoryType = JSON.parse(oldSettings);

    parsed[id].name = name;
    fs.writeFileSync(
      this.savedStreakCounterPath,
      JSON.stringify(parsed),
      'utf-8',
    );
    return parsed[id];
  }
}

export const streakDb = new StreakDb();
