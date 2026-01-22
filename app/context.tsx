'use client';

import { User } from "@/types/User";
import { createContext, Dispatch, SetStateAction, useContext, useState } from "react";

const UsersContext = createContext<{ users: User[]; setUsers: Dispatch<SetStateAction<User[]>>; userList: User[] }>(
    {
        users: [],
        setUsers: () => {},
        userList: []
    }
);

export function UsersProvider({ children, userList }: { children: React.ReactNode; userList: User[] }) {
    const [users, setUsers] = useState<User[]>(userList);

    return (
        <UsersContext.Provider value={{ users, setUsers, userList }}>
            {children}
        </UsersContext.Provider>
    );
}

export function useUsersContext() {
    const context = useContext(UsersContext);
    if (!context) {
        throw new Error("useUsersContext must be used within a UsersProvider");
    }
    return context;
}
