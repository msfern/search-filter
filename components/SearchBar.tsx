"use client";

import { useUsersContext } from "@/app/context";

const SearchBar = () => {
    const { userList, setUsers } = useUsersContext();
    
    const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
        const query = e.target.value;
        const filteredUsers = userList.filter(user => user.name.toLowerCase().includes(query.toLowerCase()));
        setUsers(filteredUsers);
    }

    return (<input type="text" placeholder="Search users..." className="mb-4 w-full max-w-md rounded border border-slate-300 px-4 py-2 text-slate-900 dark:bg-black dark:text-white" onChange={e => handleSearch(e)} />);
    
}
 
export default SearchBar;