import { UsersProvider } from "./context";
import SearchBar from "@/components/SearchBar";
import UsersTable from "@/components/UsersTable";

export default async function Home() {
  const userList = await fetch("https://jsonplaceholder.typicode.com/users").then(
    (res) => res.json()
  );

  return (
    <UsersProvider userList={userList}>
      <main className="flex flex-col min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
        <SearchBar />
        <UsersTable />
      </main> 
    </UsersProvider>
  );
}
