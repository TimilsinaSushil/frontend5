import { useContext } from "react";
import { ProfileContext } from "../pages/ProfilePage";

export default function StatusButton() {
    const { toggleStatus } = useContext(ProfileContext);

    return (
        <button
            onClick={toggleStatus}
            className="w-full mt-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-lg shadow-sm transition-colors duration-150 active:scale-95"
        >
            Toggle Status
        </button>
    );
}