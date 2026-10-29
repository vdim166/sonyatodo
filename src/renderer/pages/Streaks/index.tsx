import { useEffect, useState } from 'react';
import { Navbar } from '../../components/Navbar';
import './styles.css';
import { ipcSignals } from '../../classes/ipcSignals';
import { Button } from '../../components/shared/components/Button';

export const Streaks = () => {
  const [historyStreak, setHistoryStreak] = useState<number[]>([]);

  useEffect(() => {
    const requestHistory = async () => {
      const history = await ipcSignals.getStreakCounter();

      setHistoryStreak(history);
    };

    requestHistory();
  }, []);

  const addStreakHandle = async () => {
    try {
      const history = await ipcSignals.setStreakCounter();

      setHistoryStreak(history);
    } catch (error) {
      console.log('error', error);
    }
  };

  return (
    <div className="streaks_main">
      <Navbar />
      <div className="streaks_container">
        <div>
          <Button onClick={addStreakHandle}>Add Streak</Button>
        </div>
        <div className="streaks_history_container">
          History:
          <div className="streaks_history_container_list">
            {historyStreak.map((h) => {
              return <div>{h}</div>;
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
