import Header from "../components/Header";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";
const AdminLayout = ({children}) =>{

    return (
        <div className="grid grid-cols-[100px_1fr] md:grid-cols-[250px_1fr] grid-rows-[auto_1fr_auto] min-h-screen">
            <div className="col-span-2">
                <Header/>
            </div>
            <div className="bg-secondary col-span-2 md:col-span-1 ">
                <div className="flex flex-col gap-2 p-4 text-white">
                <Link to='/dashboard'>Dashboard</Link>
                <Link to='/tasks'>Tasks</Link>
                </div>
            </div>
            <div className="overflow-y-auto">
                {children}
            </div>
            <div className="col-span-2">
                <Footer/>
            </div>

        </div>
    );


}

export default AdminLayout;


