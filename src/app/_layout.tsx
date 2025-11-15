import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import "../global.css";
import { Stack } from "expo-router";
import { Text } from "react-native";
import { SQLiteProvider } from "expo-sqlite";
import { initHabitTable, seedInitialHabits } from "@/db";

export default function Layout() {
  return (
    <SafeAreaProvider>
      <SQLiteProvider
        databaseName="app.db"
        onInit={async (db) => {
          await initHabitTable(db);
          await seedInitialHabits(db);
        }}
      >
        <SafeAreaView className="flex-1 bg-white">
          <Text
            className="p-6 text-3xl font-bold text-center"
            style={{ backgroundColor: "#f2f2f2" }}
          >
            Todo Tracker App
          </Text>

          <Stack>
            <Stack.Screen
              name="home/index"
              options={{ title: "Home", headerShown: false }}
            />
            <Stack.Screen name="trash/index" options={{ title: "Trash" }} />
            <Stack.Screen name="form/index" options={{ title: "Form" }} />
          </Stack>
        </SafeAreaView>
      </SQLiteProvider>
    </SafeAreaProvider>
  );
}
