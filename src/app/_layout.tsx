import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import "../global.css";
import { Stack } from "expo-router";
import { SQLiteProvider } from "expo-sqlite";
import { initHabitTable, seedHabits } from "@/db"; // ✔ ĐÚNG TÊN HÀM
import { Text } from "react-native";

export default function Layout() {
  return (
    <SafeAreaProvider>
      <SQLiteProvider
        databaseName="habits.db"
        onInit={async (db) => {
          await initHabitTable(db); // ✔ Tạo bảng habits
          await seedHabits(db); // ✔ Seed dữ liệu mẫu
        }}
      >
        <SafeAreaView className="flex-1 bg-white">
          {/* HEADER TÊN APP */}
          <Text
            className="p-6 text-3xl font-bold text-center"
            style={{ backgroundColor: "#f2f2f2" }}
          >
            Habit Tracker App
          </Text>

          <Stack>
            {/* Màn hình chính */}
            <Stack.Screen
              name="home/index"
              options={{ title: "Habits", headerShown: false }}
            />

            {/* Form thêm/sửa */}
            <Stack.Screen name="form/index" options={{ title: "Habit Form" }} />
          </Stack>
        </SafeAreaView>
      </SQLiteProvider>
    </SafeAreaProvider>
  );
}
