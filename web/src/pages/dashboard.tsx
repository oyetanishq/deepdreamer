import { useAuthStore } from "@/store/user";
import { useEffect } from "react";
import { Link } from "react-router";

export default function Dashboard() {
    const state = useAuthStore();

    useEffect(() => {
        console.log(state);
    }, []);

    return (
        <main className="flex flex-1 w-full items-center justify-center flex-col px-3 sm:px-5 md:px-8">
            <h1>dashboard</h1>
            <span className="underline cursor-pointer underline-offset-2" onClick={state.logout}>
                logout
            </span>
            <Link to="/">home</Link>
        </main>
    );
}
