"use client";

import { useUsersContext } from "@/app/context";

const UsersTable = () => {
    const { users } = useUsersContext();

    return (       
    <table className="table-auto border-collapse border border-slate-400">
        <thead>
          <tr>
            <th className="border border-slate-300 px-4 py-2">ID</th>
            <th className="border border-slate-300 px-4 py-2">Name</th>
            <th className="border border-slate-300 px-4 py-2">Username</th>
            <th className="border border-slate-300 px-4 py-2">Email</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td className="border border-slate-300 px-4 py-2">{user.id}</td>
              <td className="border border-slate-300 px-4 py-2">{user.name}</td>
              <td className="border border-slate-300 px-4 py-2">{user.username}</td>
              <td className="border border-slate-300 px-4 py-2">{user.email}</td>
            </tr>
          ))}
        </tbody>
      </table> );
}
 
export default UsersTable;