import { View, Text, FlatList, TouchableOpacity } from "react-native";
import React, { useCallback, useState } from "react";
import { useSQLiteContext } from "expo-sqlite";
import { useFocusEffect, useRouter } from "expo-router";
import { Habit } from "@/types/Habit";

export default function HabitList() {
  const db = useSQLiteContext();
  const router = useRouter();
  const [habits, setHabits] = useState<Habit[]>([]);

  const loadHabits = async () => {
    const data = await db.getAllAsync(`SELECT * FROM habits ORDER BY id DESC`);
    setHabits(data as Habit[]);
  };

  useFocusEffect(
    useCallback(() => {
      loadHabits();
    }, [])
  );

  return (
    <View className="flex-1 p-4">
      {habits.length === 0 ? (
        <Text className="mt-10 text-center text-gray-600">
          Chưa có thói quen nào, hãy thêm một thói quen mới!
        </Text>
      ) : (
        <FlatList
          data={habits}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <TouchableOpacity
              className="p-4 mb-2 bg-gray-100 rounded"
              onPress={() =>
                router.push({ pathname: "/form", params: { id: item.id } })
              }
            >
              <Text className="font-bold">{item.title}</Text>
              <Text>{item.description}</Text>
              <Text>
                Trạng thái hôm nay:{" "}
                {item.done_today ? "✓ Đã xong" : "Chưa hoàn thành"}
              </Text>
            </TouchableOpacity>
          )}
        />
      )}
    </View>
  );
}
