import AdminLayout from "../layouts/AdminLayout";
import Button from "../components/Button";

const Dashboard = () => {
    return (
        <AdminLayout>
            <h2>We will create dashboard here</h2>
            <Button text='Click me' type='success' />
            <Button text='Save' type='warning' />
            <Button text='Submit' type='danger' />
        </AdminLayout>
    )
}

export default Dashboard;