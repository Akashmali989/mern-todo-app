import { useEffect, useState } from "react";
import axios from "axios";
import { MdModeEditOutline, MdOutlineDone } from "react-icons/md";
import { FaTrash } from "react-icons/fa6";
import { IoClose } from "react-icons/io5";

function App() {
  const [newTodo, setNewTodo] = useState("");
  const [todos, setTodos] = useState([]);
  const [editTodo, setEditTodo] = useState(null);
  const [editedText, setEditedText] = useState("");

  const addTodo = async (e) => {
    e.preventDefault();
    if (!newTodo.trim()) return;
    try {
      const response = await axios.post("/api/todos", { text: newTodo });
      setTodos([...todos, response.data]);

      setNewTodo("");
    } catch (error) {
      console.log("Error to add TODO: ", error);
    }
  };

  const fetchTodos = async () => {
    try {
      const response = await axios.get("/api/todos");
      setTodos(response.data);
    } catch (error) {
      console.log("Error to fetching TODOS: ", error);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  const editing = (todo) => {
    setEditTodo(todo._id);
    setEditedText(todo.text);
  };

  const saveEdit = async (id) => {
    try {
      const response = await axios.patch(`/api/todos/${id}`, {
        text: editedText,
      });
      setTodos(todos.map((todo) => (todo._id === id ? response.data : todo)));
      setEditTodo(null);
    } catch (error) {
      console.log("Error to updating TODO", error);
    }
  };

  const deleteTodo = async (id) => {
    try {
      await axios.delete(`/api/todos/${id}`);
      setTodos(todos.filter((todo) => todo._id !== id));
    } catch (error) {
      console.log("Error to deleting TODO", error);
    }
  };

  const toogleTodo = async (id) => {
    try {
      const todo = todos.find((t) => t._id === id);
      const response = await axios.patch(`/api/todos/${id}`, {
        completed: !todo.completed
      });
      setTodos(todos.map((t) => t._id === id ? response.data : t));
    } catch (error) {
      console.log("Error toogling TODO", error);
    }
  };

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-5">
        <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg p-8">
          <h1 className="text-4xl text-center font-bold text-gray-800 mb-10">
            Task Manager
          </h1>

          <form
            onSubmit={addTodo}
            className="flex items-center gap-2 shadow-sm border border-gray-400 p-2 rounded-lg"
          >
            <input
              className="flex-1 outline-none px-4 py-2 text-gray-700 placeholder-gray-400"
              type="text"
              value={newTodo}
              onChange={(e) => setNewTodo(e.target.value)}
              placeholder="What needs to be done?"
              required
            />
            <button
              type="Submit"
              className="bg-blue-500 hover:bg-blue-600 text-white font-bold px-4 py-2 rounded-lg cursor-pointer"
            >
              Add Task
            </button>
          </form>
          <div className="mt-4">
            {todos.length === 0 ? (
              <div></div>
            ) : (
              <div className="flex flex-col gap-4">
                {todos.map((todo) => (
                  <div key={todo._id}>
                    {editTodo === todo._id ? (
                      <div className="flex items-center gap-x-4">
                        <input
                          className="flex-1 outline-none px-2 py-1 border border-gray-400 rounded-lg
                        focus:ring-2 focus:ring-blue-300 text-gray-800 shadow-inner "
                          type="text"
                          value={editedText}
                          onChange={(e) => setEditedText(e.target.value)}
                        />
                        <div className="flex gap-x-2">
                          <button
                            onClick={() => saveEdit(todo._id)}
                            className="p-2 text-white bg-green-500 hover:bg-green-600 rounded-full"
                          >
                            <MdOutlineDone size={"20px"} />
                          </button>
                          <button
                            className="p-2 text-white bg-red-500 hover:bg-red-600 rounded-full"
                            onClick={() => setEditTodo(null)}
                          >
                            <IoClose size={"20px"} />
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div>
                        <div className="flex justify-between items-center">
                          <div className="flex items-center gap-x-4 overflow-hidden">
                            <button
                              onClick={() => toogleTodo(todo._id)}
                              className={`flex-shrink-0 h-5 w-5 border rounded-full flex items-center justify-center ${
                                todo.completed
                                  ? "bg-green-500 border-green-500"
                                  : "border-gray-400 hover:border-blue-600"
                              }`}
                            >
                              {todo.completed && (
                                <MdOutlineDone size={"20px"} />
                              )}
                            </button>
                            <span className="text-gray-800 font-bold truncate">
                              {todo.text}
                            </span>
                          </div>
                          <div className="flex gap-x-2">
                            <button
                              className=" p-2 rounded-full text-blue-500 hover:text-blue-700 hover:bg-blue-100 duration-200"
                              onClick={() => editing(todo)}
                            >
                              <MdModeEditOutline size={"20px"} />
                            </button>
                            <button
                              className=" p-2 rounded-lg text-red-500 hover:text-red-600 hover:bg-red-100 duration-200"
                              onClick={() => deleteTodo(todo._id)}
                            >
                              <FaTrash size={"20px"} />
                            </button>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
