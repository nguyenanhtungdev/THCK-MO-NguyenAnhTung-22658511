import {
  View,
  Text,
  FlatList,
  TextInput,
  TouchableOpacity,
  Alert,
} from "react-native";
import React, { useCallback, useMemo, useState } from "react";
import { useSQLiteContext } from "expo-sqlite";
import { Habit } from "@/types/Habit";
import { deleteHabit, getAllHabits, toggleHabitToday } from "@/db";
import { useFocusEffect, useRouter } from "expo-router";
import { FAB } from "react-native-paper";

const HomeScreen = () => {
  const db = useSQLiteContext();
  const router = useRouter();
  const [habits, setHabits] = useState<Habit[]>([]);
  const [search, setSearch] = useState("");

  const fetchHabits = async () => {
    const data = await getAllHabits(db);
    setHabits(data);
  };

  useFocusEffect(
    useCallback(() => {
      fetchHabits();
    }, [])
  );

  const filtered = useMemo(() => {
    return habits.filter((h) =>
      h.title.toLowerCase().includes(search.toLowerCase())
    );
  }, [search, habits]);

  const handlerDelete = (id: number) => {
    Alert.alert("Xác nhận", "Bạn có chắc muốn xóa thói quen này?", [
      { text: "Hủy", style: "cancel" },
      {
        text: "Xóa",
        style: "destructive",
        onPress: async () => {
          await deleteHabit(db, id);
          fetchHabits();
        },
      },
    ]);
  };

  return (
    <View className="flex-1 p-4">
      {/* SEARCH */}
      <TextInput
        placeholder="Tìm kiếm..."
        value={search}
        onChangeText={setSearch}
        className="p-2 mb-3 border border-gray-300 rounded"
      />

      {/* EMPTY STATE */}
      {filtered.length === 0 ? (
        <Text className="text-center text-gray-500">
          Không có thói quen nào.
        </Text>
      ) : (
        <FlatList
          data={filtered}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <TouchableOpacity
              className={`p-4 mb-3 rounded ${
                item.done_today ? "bg-green-200" : "bg-gray-200"
              }`}
              onPress={async () => {
                await toggleHabitToday(db, item.id);
                fetchHabits();
              }}
              onLongPress={() =>
                router.push({ pathname: "/form", params: { id: item.id } })
              }
            >
              <Text className="text-lg font-bold">{item.title}</Text>
              <Text>{item.description}</Text>
              <Text>
                Hôm nay:{" "}
                {item.done_today ? "✓ Đã hoàn thành" : "Chưa hoàn thành"}
              </Text>

              <TouchableOpacity
                onPress={() => handlerDelete(item.id)}
                className="px-3 py-1 mt-2 bg-red-600 rounded"
              >
                <Text className="text-center text-white">Xóa</Text>
              </TouchableOpacity>
            </TouchableOpacity>
          )}
        />
      )}

      {/* ADD BUTTON */}
      <FAB
        icon="plus"
        className="absolute bg-blue-600 bottom-5 right-5"
        color="white"
        onPress={() => router.push("/form")}
      />
    </View>
  );
};

export default HomeScreen;
