import { useState, useEffect } from "react";
import api from "../api/axious";
import { showError, showSuccess } from "../utils/toast";

export default function useUsers() {
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setIsLoading(true);
        const response = await api.get("/users");
        setUsers(response.data);
        showSuccess("Users loaded successfully!");
      } catch (err) {
        const errorMessage = err.message || "Failed to fetch users";
        setError(errorMessage);
        showError(errorMessage);
      } finally {
        setIsLoading(false);
      }
    };

    fetchUsers();
  }, []);

  return { users, isLoading, error };
}