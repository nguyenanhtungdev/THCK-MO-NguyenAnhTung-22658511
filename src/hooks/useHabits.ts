import { useCallback, useState } from "react";
import {
  getAllHabits,
  deleteHabit,
  toggleHabitToday,
  toggleActive,
  insertImportedHabit,
} from "@/db";
import { SQLiteDatabase } from "expo-sqlite";

export function useHabits(db: SQLiteDatabase) {
  const [habits, setHabits] = useState([]);
  const [loading, setLoading] = useState(false);

  // LOAD HABITS
  const load = useCallback(async () => {
    setLoading(true);
    const data = await getAllHabits(db);
    setHabits(data);
    setLoading(false);
  }, [db]);

  // DELETE HABIT
  const remove = useCallback(
    async (id: number) => {
      await deleteHabit(db, id);
      await load();
    },
    [db, load]
  );

  // TOGGLE DONE_TODAY
  const toggleToday = useCallback(
    async (id: number) => {
      await toggleHabitToday(db, id);
      await load();
    },
    [db, load]
  );

  // TOGGLE ACTIVE
  const toggleAct = useCallback(
    async (id: number) => {
      await toggleActive(db, id);
      await load();
    },
    [db, load]
  );

  // IMPORT FROM API — CHÍNH LÀ CÂU BẠN BỊ MẤT
  const importFromAPI = useCallback(async () => {
    setLoading(true);

    try {
      const res = await fetch(
        "https://68e9bd82f1eeb3f856e4c2ff.mockapi.io/habit"
      );
      const apiData = await res.json();

      const existing = await getAllHabits(db);

      for (const item of apiData) {
        const title = item.name;

        const exists = existing.some((h) => h.title === title);

        if (!exists) {
          await insertImportedHabit(db, {
            title: item.name,
            description: item.description,
            active: item.active,
          });
        }
      }

      await load();
    } catch (error) {
      console.log("IMPORT ERROR: ", error);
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
