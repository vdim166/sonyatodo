import { useEffect, useState } from 'react';
import { Navbar } from '../../components/Navbar';
import './styles.css';
import { ipcSignals } from '../../classes/ipcSignals';
import { Button } from '../../components/shared/components/Button';
import { StreakWidget } from '../../components/StreakWidget';

const MAX_STREAKS = 5;

export const Streaks = () => {
  const [streakIds, setStreakIds] = useState<string[]>([]);

  useEffect(() => {
    const fetchStreaks = async () => {
      try {
        const histories = await ipcSignals.getStreaksIds();

        setStreakIds(histories);
      } catch (error) {
        console.log('error', error);
      }
    };

    fetchStreaks();
  }, []);

  const addStreakHistory = async () => {
    try {
      const histories = await ipcSignals.addStreakHistory();

      setStreakIds(histories);
    } catch (error) {
      console.log('error', error);
    }
  };

  return (
    <div className="streaks_main">
      <Navbar />

      {streakIds.length > 0 ? (
        <div className="streak_con_main">
          {streakIds.map((id) => {
            return (
              <StreakWidget id={id} updateStreakIds={setStreakIds} key={id} />
            );
          })}

          {MAX_STREAKS > streakIds.length && (
            <div className="streak_con_main_add_btn">
              <Button onClick={addStreakHistory}>Add</Button>
            </div>
          )}
        </div>
      ) : (
        <div>
          <Button>Add</Button>
        </div>
      )}
    </div>
  );
};
