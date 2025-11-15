import { View, Text } from "react-native";
import { TextInput, RadioButton, Button } from "react-native-paper";
import { useState } from "react";
import React from "react";
import { useSQLiteContext } from "expo-sqlite";
import { useLocalSearchParams, useRouter } from "expo-router";
import { saveTodo } from "@/db";
import { Todo } from "@/types/Habit";

const FormScreen = () => {
  const db = useSQLiteContext();
  const router = useRouter();
  const [form, setForm] = useState<Todo>({} as Todo);
  const [value, setValue] = useState("0");
  const { id } = useLocalSearchParams<{ id: string }>();

  const handlerSave = async () => {
    const payload: Todo = {
      ...form,
      completed: value === "1" ? true : false,
    };
    await saveTodo(db, payload);
    router.back();
  };

  return (
    <View className="flex items-center justify-center flex-1">
      <View className="w-full gap-4 px-4 mx-4">
        <View>New to do</View>
        <TextInput
          label={"Title"}
          onChangeText={(value) =>
            setForm((prev) => ({ ...prev, title: value }))
          }
          value={form.title}
        ></TextInput>
        <TextInput
          label={"Description"}
          onChangeText={(value) =>
            setForm((prev) => ({ ...prev, description: value }))
          }
          value={form.description}
        ></TextInput>
        <RadioButton.Group value={value} onValueChange={setValue}>
          <Text>Status</Text>
          <RadioButton.Item label="Not completed" value="0" />
          <RadioButton.Item label="Completed" value="1" />
        </RadioButton.Group>
        <Button mode="contained" onPress={handlerSave}>
          Save
        </Button>
      </View>
    </View>
  );
};

export default FormScreen;
