import { useCallback, useState } from "react";
import { SQLiteDatabase } from "expo-sqlite";
import {
  getAllHabits,
  deleteHabit,
  toggleHabitToday,
  toggleActive,
  insertImportedHabit,
} from "@/db";

export function useHabits(db: SQLiteDatabase) {
  const [habits, setHabits] = useState([]);
  const [loading, setLoading] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    const data = await getAllHabits(db);
    setHabits(data);
    setLoading(false);
  }, [db]);

  const remove = useCallback(
    async (id: number) => {
      await deleteHabit(db, id);
      load();
    },
    [db]
  );

  const toggleToday = useCallback(
    async (id: number) => {
      await toggleHabitToday(db, id);
      load();
    },
    [db]
  );

  const toggleAct = useCallback(
    async (id: number) => {
      await toggleActive(db, id);
      load();
    },
    [db]
  );

  const importFromAPI = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch(
        "https://mocki.io/v1/4de5117d-9c62-4f27-af2a-5e92a85e1e0b"
      );
      const apiData = await res.json();

      const existing = await getAllHabits(db);

      for (const item of apiData) {
        const exists = existing.some((h) => h.title === item.name);
        if (!exists) {
          await insertImportedHabit(db, {
            title: item.name,
            description: item.description,
            active: item.active,
          });
        }
      }

      await load();
    } catch (err) {
      console.log("Error import", err);
    }
    setLoading(false);
  }, [db, load]);

  return {
    habits,
    loading,
    load,
    remove,
    toggleToday,
    toggleAct,
    importFromAPI,
  };
}
