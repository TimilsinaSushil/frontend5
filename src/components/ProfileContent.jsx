import UserInfo from "./UserInfo";
import StatusButton from "./StatusButton";

export default function ProfileContent() {
    return (
        <div className="p-4 bg-gray-50 rounded-lg border border-gray-200 space-y-4">
            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Account Details
            </h3>
            {/* This Intermediate component takes no props */}
            <UserInfo />
            <StatusButton />
        </div>
    );
}