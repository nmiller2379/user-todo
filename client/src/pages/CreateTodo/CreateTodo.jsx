import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function CreateTodo() {
  const [title, setTitle] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        "http://localhost:8080/api/todos",
        { title },
        { withCredentials: true }
      );
      console.log("Todo created:", response.data);
      navigate("/todos");
    } catch (error) {
      console.error("Error creating todo:", error);
    }
  };
  return (
    <div>
      <h1>Create A Todo</h1>
      <form onSubmit={handleSubmit}>
        <label>Todo Title:</label>
        <input
          type="text"
          name="title"
          required
          onChange={(e) => setTitle(e.target.value)}
        />
        <br />
        <button type="submit">Create Todo</button>
      </form>
    </div>
  );
}
