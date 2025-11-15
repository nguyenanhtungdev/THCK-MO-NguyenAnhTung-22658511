import { Todo } from "@/types/Habit";
import { SQLiteDatabase } from "expo-sqlite";
//Tên file -> type filed -> ràng buộc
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

export const seedInitialHabits = async (db: SQLiteDatabase) => {
  const rows = await db.getAllAsync(`SELECT * FROM habits`);
  if (rows.length === 0) {
    await db.runAsync(
      `INSERT INTO habits (title, description, created_at)
       VALUES
       ('Uống 2 lít nước', 'Nhắc nhở uống đủ nước mỗi ngày', strftime('%s','now')),
       ('Đi bộ 15 phút', 'Đi bộ nhẹ buổi sáng', strftime('%s','now'));`
    );
  }
};

export const saveTodo = async (db: SQLiteDatabase, data: Todo) => {
  await db.runAsync(
    `INSERT INTO Todos (title, description, completed, isDeleted) VALUES (?, ?, ?, ?)`,
    [
      data.title,
      data.description,
      data.completed ? 1 : 0,
      data.isDeleted ? 1 : 0,
    ]
  );
};
