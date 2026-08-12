import { createContext, useState } from "react";
import ProfileContent from "../components/ProfileContent";
import AdminLayout from "../layouts/AdminLayout";

export const ProfileContext = createContext();

export default function ProfilePage() {
    const [user, setUser] = useState({
        name: "Sushil Timilsina",
        role: "User",
        status: "Online",
    });

    const toggleStatus = () => {
        setUser((prev) => ({
            ...prev,
            status: prev.status === "Online" ? "Away" : "Online",
        }));
    };

    return (
        <ProfileContext.Provider value={{ user, toggleStatus }}>
            <AdminLayout>
                <div className="max-w-md mx-auto my-8 p-6 bg-white rounded-xl shadow-lg border border-gray-100">
                    <h1 className="text-2xl font-bold text-gray-800 mb-4">User Profile</h1>
                    <ProfileContent />
                </div>
            </AdminLayout>
        </ProfileContext.Provider>
    );
}