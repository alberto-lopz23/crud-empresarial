'use client';

import { useState } from "react";

const initialEmployees = [
  { id: 1, name: "Juan Pérez", email: "juan@empresa.com", role: "Developer" },
  { id: 2, name: "Ana Gómez", email: "ana@empresa.com", role: "Designer" },
  { id: 3, name: "Carlos Díaz", email: "carlos@empresa.com", role: "Manager" },
];

export default function App() {
  const [employees, setEmployees] = useState(initialEmployees);
  const [search, setSearch] = useState("");
  const [form, setForm] = useState({ name: "", email: "", role: "" });
  const [editingId, setEditingId] = useState(null);

  const filtered = employees.filter((e) =>
    e.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.role) {
      alert("Todos los campos son obligatorios");
      return;
    }

    if (editingId) {
      setEmployees(
        employees.map((e) =>
          e.id === editingId ? { ...e, ...form } : e
        )
      );
      setEditingId(null);
    } else {
      setEmployees([
        ...employees,
        { id: Date.now(), ...form },
      ]);
    }

    setForm({ name: "", email: "", role: "" });
  };

  const handleEdit = (emp) => {
    setForm(emp);
    setEditingId(emp.id);
  };

  const handleDelete = (id) => {
    if (confirm("¿Seguro que quieres eliminar este empleado?")) {
      setEmployees(employees.filter((e) => e.id !== id));
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 p-10 flex items-center justify-center ">
      <div className="max-w-5xl mx-auto bg-gray-300 p-8 rounded-xl shadow text-gray-800">
        <h1 className="text-3xl font-bold mb-6">
          Sistema de Gestión Empresarial
        </h1>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-3 gap-4 mb-6 "
        >
          <input
            placeholder="Nombre"
            value={form.name}
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
            className="p-3 border rounded-lg"
          />
          <input
            placeholder="Email"
            value={form.email}
            onChange={(e) =>
              setForm({ ...form, email: e.target.value })
            }
            className="p-3 border rounded-lg"
          />
          <input
            placeholder="Rol"
            value={form.role}
            onChange={(e) =>
              setForm({ ...form, role: e.target.value })
            }
            className="p-3 border rounded-lg"
          />

          <button
            type="submit"
            className="col-span-3 bg-black text-white py-3 rounded-lg hover:opacity-90"
          >
            {editingId ? "Actualizar empleado" : "Agregar empleado"}
          </button>
        </form>

        {/* Search */}
        <input
          placeholder="Buscar empleado..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="p-3 border rounded-lg mb-4 w-full"
        />

        {/* Table */}
        <table className="w-full text-left border">
          <thead className="bg-slate-200">
            <tr>
              <th className="p-3">Nombre</th>
              <th>Email</th>
              <th>Rol</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((e) => (
              <tr key={e.id} className="border-b">
                <td className="p-3">{e.name}</td>
                <td>{e.email}</td>
                <td>{e.role}</td>
                <td className="flex gap-3 p-3">
                  <button
                    onClick={() => handleEdit(e)}
                    className="text-blue-600"
                  >
                    Editar
                  </button>
                  <button
                    onClick={() => handleDelete(e.id)}
                    className="text-red-600"
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
