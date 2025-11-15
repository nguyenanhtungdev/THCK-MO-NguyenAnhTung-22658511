import { View, Text, Modal } from "react-native";
import { TextInput, Button } from "react-native-paper";
import { useSQLiteContext } from "expo-sqlite";
import React, { useState } from "react";
import { Habit } from "@/types/Habit";
import { useRouter } from "expo-router";

export default function HabitForm() {
  const db = useSQLiteContext();
  const router = useRouter();
  const [form, setForm] = useState<Partial<Habit>>({});
  const [visible, setVisible] = useState(true);

  const handlerSave = async () => {
    if (!form.title || form.title.trim() === "") {
      alert("Title không được để trống");
      return;
    }

    await db.runAsync(
      `INSERT INTO habits (title, description, created_at)
       VALUES (?, ?, strftime('%s','now'))`,
      [form.title, form.description]
    );

    router.back();
  };

  return (
    <Modal visible={visible} animationType="slide">
      <View className="flex-1 p-6">
        <Text className="mb-4 text-2xl font-bold">Thêm thói quen</Text>

        <TextInput
          label="Title"
          value={form.title}
          onChangeText={(v) => setForm({ ...form, title: v })}
        />

        <TextInput
          label="Description"
          value={form.description}
          onChangeText={(v) => setForm({ ...form, description: v })}
          className="mt-3"
        />

        <Button mode="contained" className="mt-5" onPress={handlerSave}>
          Lưu
        </Button>

        <Button mode="outlined" className="mt-2" onPress={() => router.back()}>
          Hủy
        </Button>
      </View>
    </Modal>
  );
}
