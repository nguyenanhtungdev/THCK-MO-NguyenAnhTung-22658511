import { Todo } from "@/types/Todo";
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
