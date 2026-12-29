import { useCallback, useEffect, useRef, useState } from 'react';

export type StorageValidator<T> = (value: unknown) => value is T;

function readStoredValue<T>(
  key: string,
  initialValue: T,
  validate?: StorageValidator<T>,
): T {
  if (typeof window === 'undefined') {
    return initialValue;
  }
  try {
    const raw = window.localStorage.getItem(key);
    if (raw === null) {
      return initialValue;
    }
    const parsed: unknown = JSON.parse(raw);
    if (validate && !validate(parsed)) {
      return initialValue;
    }
    return parsed as T;
  } catch {
    return initialValue;
  }
}

export function useLocalStorage<T>(
  key: string,
  initialValue: T,
  validate?: StorageValidator<T>,
): [T, (value: T | ((prev: T) => T)) => void] {
  const [storedValue, setStoredValue] = useState<T>(() =>
    readStoredValue(key, initialValue, validate),
  );

  const validatorRef = useRef<StorageValidator<T> | undefined>(validate);

  useEffect(() => {
    validatorRef.current = validate;
  }, [validate]);

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(storedValue));
    } catch {
      // Ignore storage quota or private browsing errors
    }
  }, [key, storedValue]);

  useEffect(() => {
    const handleStorage = (event: StorageEvent) => {
      if (event.storageArea && event.storageArea !== window.localStorage) {
        return;
      }
      if (event.key !== key) {
        return;
      }
      if (event.newValue === null) {
        setStoredValue(initialValue);
        return;
      }
      try {
        const parsed: unknown = JSON.parse(event.newValue);
        const validator = validatorRef.current;
        if (validator && !validator(parsed)) {
          setStoredValue(initialValue);
          return;
        }
        setStoredValue(parsed as T);
      } catch {
        setStoredValue(initialValue);
      }
    };

    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, [key, initialValue]);

  const setValue = useCallback((value: T | ((prev: T) => T)) => {
    setStoredValue((prev) => (value instanceof Function ? value(prev) : value));
  }, []);

  return [storedValue, setValue];
}
