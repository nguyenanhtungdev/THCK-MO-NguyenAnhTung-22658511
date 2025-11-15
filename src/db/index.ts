import { SQLiteDatabase } from "expo-sqlite";
import { Habit } from "@/types/Habit";

export const initHabitTable = async (db: SQLiteDatabase) => {
  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS habits(
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      description TEXT,
      active INTEGER DEFAULT 1,
      done_today INTEGER DEFAULT 0,
      created_at INTEGER
    );
  `);
};

export const seedHabits = async (db: SQLiteDatabase) => {
  const check = await db.getAllAsync("SELECT * FROM habits");
  if (check.length === 0) {
    await db.runAsync(`
      INSERT INTO habits (title, description, created_at)
      VALUES
        ('Uống 2 lít nước', 'Theo dõi lượng nước mỗi ngày', strftime('%s','now')),
        ('Đi bộ 15 phút', 'Hoạt động nhẹ buổi sáng', strftime('%s','now'));
    `);
  }
};

export const getAllHabits = async (db: SQLiteDatabase) => {
  return (await db.getAllAsync(
    "SELECT * FROM habits ORDER BY id DESC"
  )) as Habit[];
};

export const getHabitById = async (db: SQLiteDatabase, id: number) => {
  return (await db.getFirstAsync("SELECT * FROM habits WHERE id = ?", [
    id,
  ])) as Habit;
};

export const toggleActive = async (db: SQLiteDatabase, id: number) => {
  await db.runAsync(
    `UPDATE habits
     SET active = CASE WHEN active = 1 THEN 0 ELSE 1 END
     WHERE id = ?`,
    [id]
  );
};

export const insertHabit = async (db: SQLiteDatabase, data: Partial<Habit>) => {
  await db.runAsync(
    `INSERT INTO habits (title, description, created_at)
     VALUES (?, ?, strftime('%s','now'))`,
    [data.title, data.description]
  );
};

export const updateHabit = async (db: SQLiteDatabase, data: Partial<Habit>) => {
  await db.runAsync(`UPDATE habits SET title=?, description=? WHERE id=?`, [
    data.title,
    data.description,
    data.id,
  ]);
};

export const toggleHabitToday = async (db: SQLiteDatabase, id: number) => {
  await db.runAsync(
    `UPDATE habits
     SET done_today = CASE WHEN done_today = 1 THEN 0 ELSE 1 END
     WHERE id = ?`,
    [id]
  );
};

export const deleteHabit = async (db: SQLiteDatabase, id: number) => {
  await db.runAsync(`DELETE FROM habits WHERE id = ?`, [id]);
};

export const insertImportedHabit = async (
  db: SQLiteDatabase,
  habit: { title: string; description?: string; active?: number }
) => {
  await db.runAsync(
    `INSERT INTO habits (title, description, active, created_at)
     VALUES (?, ?, ?, strftime('%s','now'))`,
    [habit.title, habit.description || null, habit.active ?? 1]
  );
};
