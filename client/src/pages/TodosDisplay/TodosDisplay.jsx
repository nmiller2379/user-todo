import React from 'react'
import axios from 'axios';
import { useState, useEffect } from 'react';

export default function TodosDisplay() {
    const [todos, setTodos] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
      const fetchTodos = async () => {
        try {
          const response = await axios.get("/api/todos", { withCredentials: true });
          setTodos(response.data);
        } catch (error) {
          console.error("Error fetching todos:", error);
        } finally {
          setLoading(false);
        }
      };

      fetchTodos();
    }, []);

  return (
    <div>
      I'm the Todos Display page.
    </div>
  )
}
