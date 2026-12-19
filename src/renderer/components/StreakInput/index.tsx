import { useEffect, useState } from 'react';
import { Input } from '../shared/components/Input';
import './styles.css';
import { useDebounce } from '../shared/hooks/useDebounce';
import { useNotificationManager } from '../../hooks/useNotificationManager';
import { ipcSignals } from '../../classes/ipcSignals';

type StreakInputType = {
  id: string;
  name?: string;
};

export const StreakInput = ({ name, id }: StreakInputType) => {
  const [inputName, setInputName] = useState(name);

  const { addNotification } = useNotificationManager();

  const debouncedQuery = useDebounce(inputName, 500);

  useEffect(() => {
    if (name) setInputName(name);
  }, [name]);

  useEffect(() => {
    if (debouncedQuery !== name) {
      const setName = async () => {
        try {
          if (debouncedQuery === name) return;
          if (debouncedQuery === undefined) return;

          await ipcSignals.setStreakName(id, debouncedQuery);

          addNotification('Name set', 'NOTE');
        } catch (error) {
          console.log('error', error);
        }
      };

      setName();
    }
  }, [debouncedQuery]);

  const handleOnChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputName(e.target.value);
  };

  return (
    <Input
      className="streaks_container_header_input"
      value={inputName || ''}
      onChange={handleOnChange}
    />
  );
};
