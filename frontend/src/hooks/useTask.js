import { useCallback, useEffect, useState } from "react";
import { fetchTasks } from "../services";
import { getErrorMessage } from "../utils";

export default function useTask() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const refreshTasks = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      setTasks(await fetchTasks());
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { refreshTasks(); }, [refreshTasks]);

  return { tasks, setTasks, loading, error, refreshTasks };
}
