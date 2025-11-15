export type Habit = {
  id: number;
  title: string;
  description?: string;
  active: number; // 1 = đang sử dụng, 0 = không dùng
  done_today: number; // 1 = đã hoàn thành hôm nay, 0 = chưa
  created_at: number; // timestamp (unix)
};
