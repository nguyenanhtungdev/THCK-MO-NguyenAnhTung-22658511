import { View, Text } from "react-native";
import React, { useEffect, useState } from "react";
import { TextInput, Button } from "react-native-paper";
import { useSQLiteContext } from "expo-sqlite";
import { Habit } from "@/types/Habit";
import { insertHabit, getHabitById, updateHabit } from "@/db";
import { useRouter, useLocalSearchParams } from "expo-router";

export default function FormScreen() {
  const db = useSQLiteContext();
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();

  const [form, setForm] = useState<Partial<Habit>>({});

  useEffect(() => {
    if (id) {
      getHabitById(db, Number(id)).then((data) => {
        setForm(data);
      });
    }
  }, [id]);

  const handlerSave = async () => {
    if (!form.title || form.title.trim() === "") {
      alert("Title không được để trống!");
      return;
    }

    if (id) {
      await updateHabit(db, { ...form, id: Number(id) });
    } else {
      await insertHabit(db, form);
    }

    router.back();
  };

  return (
    <View className="flex-1 gap-4 p-4">
      <Text className="mb-2 text-2xl font-bold">
        {id ? "Sửa thói quen" : "Thêm thói quen mới"}
      </Text>

      <TextInput
        label="Title"
        value={form.title}
        onChangeText={(text) => setForm({ ...form, title: text })}
      />

      <TextInput
        label="Description"
        value={form.description}
        onChangeText={(text) => setForm({ ...form, description: text })}
        className="mt-3"
      />

      <Button mode="contained" onPress={handlerSave} className="mt-4">
        Lưu
      </Button>

      <Button mode="outlined" onPress={() => router.back()} className="mt-2">
        Hủy
      </Button>
    </View>
  );
}
