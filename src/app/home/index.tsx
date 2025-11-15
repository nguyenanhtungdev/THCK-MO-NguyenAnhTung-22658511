import {
  View,
  Text,
  FlatList,
  TextInput,
  Switch,
  TouchableOpacity,
  Alert,
  StyleSheet,
} from "react-native";
import React, { useCallback, useMemo, useState } from "react";
import { useSQLiteContext } from "expo-sqlite";
import { useFocusEffect, useRouter } from "expo-router";
import { useHabits } from "@/hooks/useHabits";
import { FAB } from "react-native-paper";

const HomeScreen = () => {
  const db = useSQLiteContext();
  const router = useRouter();

  const [search, setSearch] = useState("");
  const [onlyActive, setOnlyActive] = useState(false);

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

  const filtered = useMemo(() => {
    let result = habits;
    if (search.trim()) {
      result = result.filter((h) =>
        h.title.toLowerCase().includes(search.toLowerCase())
      );
    }
    if (onlyActive) {
      result = result.filter((h) => h.active === 1);
    }
    return result;
  }, [search, onlyActive, habits]);

  return (
    <View style={styles.container}>
      {/* Search */}
      <TextInput
        placeholder="Tìm kiếm thói quen..."
        value={search}
        onChangeText={setSearch}
        style={styles.searchInput}
        placeholderTextColor="#9CA3AF"
      />

      {/* Filter */}
      <View style={styles.filterRow}>
        <Switch value={onlyActive} onValueChange={setOnlyActive} />
        <Text style={styles.filterText}>Chỉ hiển thị Active</Text>
      </View>

      {/* Import Button */}
      <TouchableOpacity
        disabled={loading}
        onPress={importFromAPI}
        style={[
          styles.importButton,
          { backgroundColor: loading ? "#9CA3AF" : "#2563EB" },
        ]}
      >
        <Text style={styles.importButtonText}>
          {loading ? "Đang nhập dữ liệu..." : "⬇ Import từ API"}
        </Text>
      </TouchableOpacity>

      {/* List */}
      <FlatList
        data={filtered}
        refreshing={loading}
        onRefresh={load}
        keyExtractor={(item) => item.id.toString()}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyIcon}>📭</Text>
            <Text style={styles.emptyTitle}>
              Chưa có thói quen nào, hãy thêm một thói quen mới!
            </Text>
          </View>
        }
        contentContainerStyle={{ paddingBottom: 100 }}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <TouchableOpacity onPress={() => toggleToday(item.id)}>
              <Text style={styles.habitTitle}>{item.title}</Text>
              <Text style={styles.habitDesc}>{item.description || "—"}</Text>
              <Text
                style={[
                  styles.habitStatus,
                  { color: item.done_today ? "#16a34a" : "#dc2626" },
                ]}
              >
                {item.done_today
                  ? "✓ Hoàn thành hôm nay"
                  : "• Chưa hoàn thành hôm nay"}
              </Text>
            </TouchableOpacity>

            <Text style={styles.habitActive}>
              Trạng thái: {item.active ? "Đang dùng" : "Không dùng"}
            </Text>

            {/* Buttons */}
            <View style={styles.buttonRow}>
              {/* Edit */}
              <TouchableOpacity
                style={[
                  styles.btn,
                  { backgroundColor: "#f59e0b", marginRight: 4 },
                ]}
                onPress={() => router.push(`/form?id=${item.id}`)}
              >
                <Text style={styles.btnText}>Sửa</Text>
              </TouchableOpacity>

              {/* Toggle */}
              <TouchableOpacity
                style={[
                  styles.btn,
                  {
                    backgroundColor: item.active ? "#2563EB" : "#9CA3AF",
                    marginHorizontal: 4,
                  },
                ]}
                onPress={() => toggleAct(item.id)}
              >
                <Text style={styles.btnText}>
                  {item.active ? "Tắt Active" : "Bật Active"}
                </Text>
              </TouchableOpacity>

              {/* Delete */}
              <TouchableOpacity
                style={[
                  styles.btn,
                  { backgroundColor: "#dc2626", marginLeft: 4 },
                ]}
                onPress={() =>
                  Alert.alert("Xác nhận", "Bạn muốn xóa thói quen này?", [
                    { text: "Hủy" },
                    {
                      text: "Xóa",
                      onPress: () => remove(item.id),
                      style: "destructive",
                    },
                  ])
                }
              >
                <Text style={styles.btnText}>Xóa</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />

      {/* FAB */}
      <FAB
        icon="plus"
        style={styles.fab}
        color="white"
        onPress={() => router.push("/form")}
      />
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
    padding: 16,
  },
  searchInput: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    marginBottom: 12,
    color: "#111827",
  },
  filterRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  filterText: {
    marginLeft: 8,
    fontSize: 15,
    color: "#4B5563",
  },
  importButton: {
    paddingVertical: 14,
    borderRadius: 12,
    marginBottom: 16,
  },
  importButtonText: {
    textAlign: "center",
    color: "white",
    fontWeight: "600",
    fontSize: 16,
  },
  card: {
    backgroundColor: "white",
    borderRadius: 20,
    padding: 16,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  habitTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1F2937",
    marginBottom: 4,
  },
  habitDesc: {
    color: "#6B7280",
    marginBottom: 6,
  },
  habitStatus: {
    fontWeight: "600",
  },
  habitActive: {
    marginTop: 10,
    fontWeight: "600",
    color: "#374151",
  },
  buttonRow: {
    flexDirection: "row",
    marginTop: 14,
    justifyContent: "space-between",
  },
  btn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 10,
  },
  btnText: {
    color: "white",
    textAlign: "center",
    fontWeight: "600",
  },
  emptyText: {
    textAlign: "center",
    marginTop: 40,
    color: "#9CA3AF",
    fontSize: 16,
  },
  fab: {
    position: "absolute",
    bottom: 20,
    right: 20,
    backgroundColor: "#2563EB",
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
  },
  emptyContainer: {
    marginTop: 60,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: 12,
  },
  emptyTitle: {
    textAlign: "center",
    fontSize: 16,
    color: "#6B7280", // text-gray-500
    fontWeight: "500",
  },
});
