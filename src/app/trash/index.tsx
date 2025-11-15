import { View, Text, FlatList } from "react-native";
import React, { useCallback } from "react";
import { useSQLiteContext } from "expo-sqlite";
import { Todo } from "@/types/Habit";
import { getAll } from "@/db";
import { useFocusEffect } from "expo-router";
import { Button, Card } from "react-native-paper";

const TrashScreen = () => {
  const db = useSQLiteContext();
  const [todos, setTodos] = React.useState<Todo[]>([]);
  const handlerFetchTodos = () => {
    getAll(db, 1).then((data) => {
      setTodos(data as Todo[]);
    });
  };

  useFocusEffect(
    useCallback(() => {
      handlerFetchTodos();
    }, [])
  );

  return (
    <View className="flex flex-1 p-6">
      <FlatList
        data={todos}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View className="mb-3">
            <Card>
              <Card.Title title={item.title} />

              <Card.Content>
                <Text>Description: {item.description}</Text>
                <Text>Completed: {item.completed ? "Yes" : "No"}</Text>
              </Card.Content>

              <Card.Actions>
                <Button mode="contained" onPress={() => {}}>
                  Restore
                </Button>
              </Card.Actions>
            </Card>
          </View>
        )}
      ></FlatList>
    </View>
  );
};

export default TrashScreen;
