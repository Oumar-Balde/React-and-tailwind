import React, { useState, useEffect } from "react";
export function TodoList() {
  const [tasks, setTasks] = useState([]);
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterCategory, setFilterCategory] = useState("all");
  const [newTask, setNewTask] = useState("");
  const [newCategory, setNewCategory] = useState("html");
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    const savedTasks = localStorage.getItem("tasks");
    if (savedTasks) {
      setTasks(JSON.parse(savedTasks));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (newTask.trim()) {
      if (editingId) {
        setTasks(tasks.map(task =>
          task.id === editingId
            ? { ...task, text: newTask, category: newCategory }
            : task
        ));
        setEditingId(null);
      } else {
        setTasks([
          ...tasks,
          {
            id: Date.now(),
            text: newTask,
            completed: false,
            category: newCategory,
          },
        ]);
      }
      setNewTask("");
    }
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const editTask = (task) => {
    setNewTask(task.text);
    setNewCategory(task.category);
    setEditingId(task.id);
  };

  const clearAllTasks = () => {
    if (window.confirm("Supprimer toutes les tâches ?")) {
      setTasks([]);
    }
  };

  const toggleAllTasks = () => {
    const allDone = tasks.every(task => task.completed);
    setTasks(tasks.map(task => ({ ...task, completed: !allDone })));
  };

  const exportTasks = () => {
    const dataStr = JSON.stringify(tasks, null, 2);
    const blob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "todolist.json";
    a.click();
  };

  const importTasks = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      try {
        const imported = JSON.parse(reader.result);
        if (Array.isArray(imported)) {
          setTasks(imported);
        } else {
          alert("Fichier invalide");
        }
      } catch {
        alert("Erreur lors de l'import");
      }
    };
    reader.readAsText(file);
  };

  const filteredTasks = tasks.filter(task => {
    const statusMatch =
      filterStatus === "all" ||
      (filterStatus === "completed" && task.completed) ||
      (filterStatus === "active" && !task.completed);

    const categoryMatch =
      filterCategory === "all" || task.category === filterCategory;

    return statusMatch && categoryMatch;
  });

  return (
    <div className="p-4 text-white max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">ToDo List complète</h1>

      <div className="flex gap-2 mb-4">
        <input
          type="text"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          className="border p-2 flex-1"
          placeholder="Nouvelle tâche"
        />
        <select
          value={newCategory}
          onChange={(e) => setNewCategory(e.target.value)}
          className="border p-2"
        >
          <option value="html">HTML</option>
          <option value="css">CSS</option>
          <option value="js">JS</option>
        </select>
        <button
          onClick={addTask}
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          {editingId ? "Modifier" : "Ajouter"}
        </button>
      </div>

      <div className="flex gap-4 mb-4 flex-wrap">
        <div>
          <label>Statut:</label>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="ml-2 border p-1 bg-gray-800"
          >
            <option value="all">Toutes</option>
            <option value="active">Actives</option>
            <option value="completed">Terminées</option>
          </select>
        </div>
        <div>
          <label>Catégorie:</label>
          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="ml-2 border p-1 bg-gray-600"
          >
            <option value="all">Toutes</option>
            <option value="html">HTML</option>
            <option value="css">CSS</option>
            <option value="js">JS</option>
          </select>
        </div>
        <button onClick={toggleAllTasks} className="bg-yellow-400 text-white px-3 py-1 rounded">
          Tout cocher/décocher
        </button>
        <button onClick={clearAllTasks} className="bg-red-500 text-white px-3 py-1 rounded">
          Supprimer tout
        </button>
        <button onClick={exportTasks} className="bg-green-500 text-white px-3 py-1 rounded">
          Exporter JSON
        </button>
        <label className="bg-gray-300 px-3 py-1 rounded cursor-pointer">
          Importer JSON
          <input type="file" accept=".json" onChange={importTasks} hidden />
        </label>
      </div>

      <ul>
        {filteredTasks.map(task => (
          <li
            key={task.id}
            className="p-2 border-b flex justify-between items-center"
          >
            <span
              onClick={() => toggleTask(task.id)}
              className={`cursor-pointer flex-1 ${
                task.completed ? "line-through text-gray-500" : ""
              }`}
            >
              {task.text} —{" "}
              <span className="italic text-sm">{task.category.toUpperCase()}</span>
            </span>
            <div className="flex gap-2 ml-2">
              <button
                onClick={() => editTask(task)}
                className="text-blue-500 hover:underline"
              >
                Modifier
              </button>
              <button
                onClick={() => deleteTask(task.id)}
                className="text-red-500 hover:underline"
              >
                Supprimer
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
