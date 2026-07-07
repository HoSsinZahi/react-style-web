import { useEffect, useState } from 'react';

function readValue(key, defaultValue) {
  if (typeof window === 'undefined') {
    return { value: defaultValue, error: null };
  }

  try {
    const savedValue = window.localStorage.getItem(key);
    if (savedValue === null) {
      return { value: defaultValue, error: null };
    }

    return { value: JSON.parse(savedValue), error: null };
  } catch (error) {
    return {
      value: defaultValue,
      error: 'Saved data could not be read. The dashboard loaded safe defaults instead.',
    };
  }
}

function useLocalStorage(key, defaultValue) {
  const initial = readValue(key, defaultValue);
  const [value, setValue] = useState(initial.value);
  const [error, setError] = useState(initial.error);

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
      setError(null);
    } catch (storageError) {
      setError('Progress could not be saved in this browser session.');
    }
  }, [key, value]);

  return [value, setValue, error];
}

export default useLocalStorage;
