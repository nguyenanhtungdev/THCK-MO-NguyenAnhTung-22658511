import {
  View,
  Text,
  FlatList,
  TextInput,
  Switch,
  TouchableOpacity,
  Alert,
} from "react-native";
import React, { useCallback, useMemo, useState } from "react";
import { useSQLiteContext } from "expo-sqlite";
import { useFocusEffect, useRouter } from "expo-router";
import { Habit } from "@/types/Habit";
import { useHabits } from "@/hooks/useHabits";
import { FAB } from "react-native-paper";

const HomeScreen = () => {
  const db = useSQLiteContext();
  const router = useRouter();

  const [search, setSearch] = useState("");
  const [onlyActive, setOnlyActive] = useState(false);

  // lấy hàm + biến từ hook
  const {
    habits,
    loading,
    load,
    remove,
    toggleToday,
    toggleAct,
    importFromAPI,
  } = useHabits(db);

  useFocusEffect(
    useCallback(() => {
      load();
    }, [load])
  );

  // ======================================
  // useMemo — Tối ưu hiệu năng lọc
  // ======================================
  const filtered = useMemo(() => {
    let result = habits;

    if (search.trim().length > 0) {
      result = result.filter((item) =>
        item.title.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (onlyActive) {
      result = result.filter((item) => item.active === 1);
    }

    return result;
  }, [search, onlyActive, habits]);

  return (
    <View className="flex-1 p-4">
      {/* SEARCH INPUT */}
      <TextInput
        placeholder="Tìm kiếm thói quen..."
        value={search}
        onChangeText={setSearch}
        className="p-2 mb-3 border border-gray-400 rounded"
      />

      {/* ACTIVE FILTER */}
      <View className="flex-row items-center mb-3">
        <Switch value={onlyActive} onValueChange={setOnlyActive} />
        <Text className="ml-2">Chỉ hiển thị Active</Text>
      </View>

      {/* IMPORT BUTTON */}
      <TouchableOpacity
        disabled={loading}
        className="p-3 mb-3 rounded"
        style={{ backgroundColor: loading ? "#999" : "#4a90e2" }}
        onPress={importFromAPI}
      >
        <Text className="font-bold text-center text-white">
          {loading ? "Đang import..." : "Import từ API"}
        </Text>
      </TouchableOpacity>

      {/* EMPTY STATE */}
      {filtered.length === 0 && !loading ? (
        <Text className="mt-10 text-center text-gray-500">
          Không có thói quen nào phù hợp.
        </Text>
      ) : (
        <FlatList
          data={filtered}
          refreshing={loading}
          onRefresh={load}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <View className="p-4 mb-3 bg-gray-100 rounded">
              {/* TOGGLE DONE TODAY */}
              <TouchableOpacity onPress={() => toggleToday(item.id)}>
                <Text className="text-lg font-bold">{item.title}</Text>
                <Text>{item.description}</Text>
                <Text>
                  Hôm nay:{" "}
                  {item.done_today ? "✓ Đã hoàn thành" : "Chưa hoàn thành"}
                </Text>
              </TouchableOpacity>

              {/* ACTIVE LABEL */}
              <Text className="mt-2 font-semibold">
                Active: {item.active === 1 ? "Đang dùng" : "Không dùng"}
              </Text>

              {/* TOGGLE ACTIVE */}
              <TouchableOpacity
                onPress={() => toggleAct(item.id)}
                className={`mt-2 p-2 rounded ${
                  item.active === 1 ? "bg-blue-500" : "bg-gray-400"
                }`}
              >
                <Text className="text-center text-white">
                  {item.active === 1 ? "Tắt Active" : "Bật Active"}
                </Text>
              </TouchableOpacity>

              {/* DELETE BUTTON */}
              <TouchableOpacity
                className="p-2 mt-2 bg-red-600 rounded"
                onPress={() =>
                  Alert.alert("Xác nhận xóa", "Bạn có chắc muốn xóa?", [
                    { text: "Hủy" },
                    {
                      text: "Xóa",
                      onPress: () => remove(item.id),
                      style: "destructive",
                    },
                  ])
                }
              >
                <Text className="text-center text-white">Xóa</Text>
              </TouchableOpacity>
            </View>
          )}
        />
      )}

      <FAB
        icon={"plus"}
        className="absolute bg-blue-600 rounded-full bottom-5 right-5"
        color="white"
        onPress={() => router.push("/form")}
      />
    </View>
  );
};

export default HomeScreen;
