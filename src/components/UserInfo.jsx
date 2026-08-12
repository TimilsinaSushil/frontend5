import { useContext } from "react";
import { ProfileContext } from "../pages/ProfilePage";

export default function UserInfo() {
  // 3. Access user object directly from Context
  const { user } = useContext(ProfileContext);

  return (
    <div className="space-y-2 text-sm text-gray-700">
      <p>
        <span className="font-semibold text-gray-900">Name:</span> {user.name}
      </p>
      <p>
        <span className="font-semibold text-gray-900">Role:</span> {user.role}
      </p>
      <div className="flex items-center gap-2">
        <span className="font-semibold text-gray-900">Status:</span>
        <span
          className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${
            user.status === "Online"
              ? "bg-emerald-100 text-emerald-800"
              : "bg-amber-100 text-amber-800"
          }`}
        >
          {user.status}
        </span>
      </div>
    </div>
  );
}