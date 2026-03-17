import React from "react";

const users = [
  { id: 1, name: "John Doe", email: "john@mail.com", status: "Active" },
  { id: 2, name: "Jane Smith", email: "jane@mail.com", status: "Inactive" },
  { id: 3, name: "Alex Johnson", email: "alex@mail.com", status: "Active" },
];

export default function Users() {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Users</h1>

     <div className="bg-white dark:bg-gray-800 shadow rounded-xl overflow-hidden overflow-x-auto">
        <table className="w-full text-left min-w-[600px]">
          {/* Header */}
          <thead className="bg-gray-100 dark:bg-gray-700">
            <tr>
              <th className="p-3">User</th>
              <th className="p-3">Email</th>
              <th className="p-3">Status</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>

          {/* Body */}
          <tbody>
            {users.map((user) => (
              <tr
                key={user.id}
                className="border-t dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition"
              >
                <td className="p-3 flex items-center gap-3">
                  <img
                    src={`https://i.pravatar.cc/40?img=${user.id}`}
                    alt=""
                    className="w-8 h-8 rounded-full"
                  />
                  <span>{user.name}</span>
                </td>

                <td className="p-3">{user.email}</td>

                <td className="p-3">
                  <span
                    className={`px-3 py-1 rounded-full text-sm ${
                      user.status === "Active"
                        ? "bg-green-100 text-green-600"
                        : "bg-red-100 text-red-600"
                    }`}
                  >
                    {user.status}
                  </span>
                </td>

                <td className="p-3 space-x-2">
                  <button className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600">
                    Edit
                  </button>
                  <button className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600">
                    Delete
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