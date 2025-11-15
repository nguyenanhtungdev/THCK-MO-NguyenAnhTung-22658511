import { View, Text, FlatList } from "react-native";
import React, { useCallback } from "react";
import { useSQLiteContext } from "expo-sqlite";
import { Todo } from "@/types/Todo";
import { deleteTodo, getAll } from "@/db";
import { useFocusEffect } from "expo-router";
import { FAB } from "react-native-paper";
import { useRouter } from "expo-router";
import { Button, Card } from "react-native-paper";
// dung rnfe
const HomeScreen = () => {
  const db = useSQLiteContext();
  const router = useRouter();
  const [todos, setTodos] = React.useState<Todo[]>([]);
  const handlerFetchTodos = () => {
    getAll(db, 0).then((data) => {
      setTodos(data as Todo[]);
    });
  };

  const handlerDeleteTodo = (id: number) => {
    deleteTodo(db, id).then(() => {
      handlerFetchTodos();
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
                <Button
                  mode="contained"
                  onPress={() =>
                    router.push({ pathname: "/form", params: { id: item.id } })
                  }
                >
                  Edit
                </Button>

                <Button
                  mode="contained"
                  buttonColor="red"
                  textColor="white"
                  onPress={() => handlerDeleteTodo(item.id)}
                >
                  Delete
                </Button>
              </Card.Actions>
            </Card>
          </View>
        )}
      ></FlatList>
      <FAB
        className="absolute bg-green-600 rounded-full bottom-3 right-3"
        icon={"plus"}
        color="white"
        onPress={() => router.navigate("/form")}
      ></FAB>
      <FAB
        className="absolute bg-red-600 rounded-full bottom-3 left-3"
        icon={"trash-can"}
        color="white"
        onPress={() => router.navigate("/trash")}
      ></FAB>
    </View>
  );
};

export default HomeScreen;
