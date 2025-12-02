"use client";

import type { ScheduleItem } from '@/lib/types';
import {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
  useMemo,
} from 'react';
import {
  useFirestore,
  useUser,
  useCollection,
  useMemoFirebase,
} from '@/firebase';
import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
} from 'firebase/firestore';
import {
  addDocumentNonBlocking,
  updateDocumentNonBlocking,
  deleteDocumentNonBlocking,
} from '@/firebase/non-blocking-updates';

interface ScheduleContextType {
  schedule: ScheduleItem[];
  addScheduleItem: (item: Omit<ScheduleItem, 'id' | 'userId'>) => void;
  updateScheduleItem: (item: ScheduleItem) => void;
  deleteScheduleItem: (id: string) => void;
  loading: boolean;
}

const ScheduleContext = createContext<ScheduleContextType | undefined>(
  undefined
);

export function ScheduleProvider({ children }: { children: ReactNode }) {
  const firestore = useFirestore();
  const { user, isUserLoading } = useUser();

  const scheduleCollectionPath = useMemo(
    () => (user ? `users/${user.uid}/scheduleEntries` : null),
    [user]
  );

  const scheduleQuery = useMemoFirebase(
    () =>
      scheduleCollectionPath ? collection(firestore, scheduleCollectionPath) : null,
    [firestore, scheduleCollectionPath]
  );

  const {
    data: schedule,
    isLoading,
    error,
  } = useCollection<ScheduleItem>(scheduleQuery);

  const addScheduleItem = (item: Omit<ScheduleItem, 'id' | 'userId'>) => {
    if (!scheduleCollectionPath) return;
    const colRef = collection(firestore, scheduleCollectionPath);
    addDocumentNonBlocking(colRef, { ...item, userId: user?.uid });
  };

  const updateScheduleItem = (updatedItem: ScheduleItem) => {
    if (!scheduleCollectionPath) return;
    const docRef = doc(
      firestore,
      scheduleCollectionPath,
      updatedItem.id
    );
    const { id, ...data } = updatedItem;
    updateDocumentNonBlocking(docRef, data);
  };

  const deleteScheduleItem = (id: string) => {
    if (!scheduleCollectionPath) return;
    const docRef = doc(firestore, scheduleCollectionPath, id);
    deleteDocumentNonBlocking(docRef);
  };

  if (error) {
    console.error("Error fetching schedule:", error);
  }

  return (
    <ScheduleContext.Provider
      value={{
        schedule: schedule || [],
        addScheduleItem,
        updateScheduleItem,
        deleteScheduleItem,
        loading: isLoading || isUserLoading,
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
