import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import "../global.css";
import { Stack } from "expo-router";
import { SQLiteProvider } from "expo-sqlite";
import { initHabitTable, seedHabits } from "@/db";
import { Platform, StatusBar } from "react-native";

export default function Layout() {
  return (
    <SafeAreaProvider>
      <SQLiteProvider
        databaseName="habits.db"
        onInit={async (db) => {
          await initHabitTable(db);
          await seedHabits(db);
        }}
      >
        <SafeAreaView className="flex-1 bg-white">
          {/* StatusBar cho iOS/Android */}
          <StatusBar
            barStyle="dark-content"
            backgroundColor={Platform.OS === "android" ? "#ffffff" : undefined}
          />

          <Stack
            screenOptions={{
              headerStyle: {
                backgroundColor: "#ffffff", // màu header
              },
              headerTitleAlign: "center",
              headerTitleStyle: {
                fontWeight: "bold",
                fontSize: 18,
              },
              headerTintColor: "#1F2937", // màu nút back, title
            }}
          >
            <Stack.Screen
              name="home/index"
              options={{ title: "Danh sách thói quen" }}
            />
            <Stack.Screen
              name="form/index"
              options={({ route }) => ({
                title: "Thêm / Sửa thói quen",
                headerBackTitle: "Quay lại", // iOS
              })}
            />
          </Stack>
        </SafeAreaView>
      </SQLiteProvider>
    </SafeAreaProvider>
  );
}
