"use client";

import type { ScheduleItem } from '@/lib/types';
import {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
  useCallback,
} from 'react';
import { useAuth } from './auth-context';

interface ScheduleContextType {
  schedule: ScheduleItem[];
  addScheduleItem: (item: Omit<ScheduleItem, 'id'>) => void;
  updateScheduleItem: (item: ScheduleItem) => void;
  deleteScheduleItem: (id: string) => void;
  loading: boolean;
}

const ScheduleContext = createContext<ScheduleContextType | undefined>(
  undefined
);

export function ScheduleProvider({ children }: { children: ReactNode }) {
  const [schedule, setSchedule] = useState<ScheduleItem[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  const getStorageKey = useCallback(() => {
    return user ? `eduplanner-schedule-${user.email}` : null;
  }, [user]);

  useEffect(() => {
    setLoading(true);
    const storageKey = getStorageKey();
    if (storageKey) {
      try {
        const storedSchedule = localStorage.getItem(storageKey);
        if (storedSchedule) {
          setSchedule(JSON.parse(storedSchedule));
        } else {
          setSchedule([]);
        }
      } catch (error) {
        console.error('Failed to parse schedule from localStorage', error);
        setSchedule([]);
      }
    } else {
      setSchedule([]);
    }
    setLoading(false);
  }, [getStorageKey]);

  const saveSchedule = (newSchedule: ScheduleItem[]) => {
    const storageKey = getStorageKey();
    if (storageKey) {
      localStorage.setItem(storageKey, JSON.stringify(newSchedule));
    }
  };

  const addScheduleItem = (item: Omit<ScheduleItem, 'id'>) => {
    const newItem = { ...item, id: new Date().toISOString() };
    const newSchedule = [...schedule, newItem];
    setSchedule(newSchedule);
    saveSchedule(newSchedule);
  };

  const updateScheduleItem = (updatedItem: ScheduleItem) => {
    const newSchedule = schedule.map((item) =>
      item.id === updatedItem.id ? updatedItem : item
    );
    setSchedule(newSchedule);
    saveSchedule(newSchedule);
  };

  const deleteScheduleItem = (id: string) => {
    const newSchedule = schedule.filter((item) => item.id !== id);
    setSchedule(newSchedule);
    saveSchedule(newSchedule);
  };

  return (
    <ScheduleContext.Provider
      value={{
        schedule,
        addScheduleItem,
        updateScheduleItem,
        deleteScheduleItem,
        loading,
      }}
    >
      {children}
    </ScheduleContext.Provider>
  );
}

export function useSchedule() {
  const context = useContext(ScheduleContext);
  if (context === undefined) {
    throw new Error('useSchedule must be used within a ScheduleProvider');
  }
  return context;
}
