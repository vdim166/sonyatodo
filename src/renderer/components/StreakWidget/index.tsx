import { useEffect, useState } from 'react';
import { ipcSignals } from '../../classes/ipcSignals';
import { Button } from '../shared/components/Button';
import './styles.css';
import { Input } from '../shared/components/Input';
import { StreakInput } from '../StreakInput';

type StreakWidgetType = {
  id: string;
  updateStreakIds: (prev: string[]) => void;
};

export const StreakWidget = ({ id, updateStreakIds }: StreakWidgetType) => {
  const [historyStreak, setHistoryStreak] = useState<{
    history: number[];
    name?: string | undefined;
  } | null>(null);

  useEffect(() => {
    const requestHistory = async () => {
      const history = await ipcSignals.getStreakCounter(id);

      setHistoryStreak(history);
    };

    requestHistory();
  }, [id]);

  const addStreakHandle = async () => {
    try {
      const history = await ipcSignals.setStreakCounter(id);

      setHistoryStreak(history);
    } catch (error) {
      console.log('error', error);
    }
  };

  const removeStreakHandle = async () => {
    try {
      const histories = await ipcSignals.removeStreakHistory(id);

      updateStreakIds(histories);
    } catch (error) {
      console.log('error', error);
    }
  };

  const deleteSpecificDate = async (date: number) => {
    try {
      const history = await ipcSignals.removeSpecificStreakHistory(id, date);

      setHistoryStreak(history);
    } catch (error) {
      console.log('error', error);
    }
  };

  return (
    <div className="streaks_container">
      <div className="streaks_container_header">
        {historyStreak !== null && (
          <StreakInput name={historyStreak?.name} id={id} />
        )}
        <Button onClick={addStreakHandle}>Add Streak</Button>
      </div>
      <div className="streaks_history_container">
        History:
        <div className="streaks_history_container_list">
          {historyStreak?.history.map((h) => {
            return (
              <div
                className="streaks_history_option"
                key={h}
                onClick={() => deleteSpecificDate(h)}
              >
                {h}
              </div>
            );
          })}
        </div>
      </div>

      <div>
        <Button onClick={removeStreakHandle}>Remove Streak</Button>
      </div>
    </div>
  );
};
