import { useEffect, useState } from "react";
import AdminLayout from "../layouts/AdminLayout"
import axios from "axios";
import Modal from "../components/Modal";

const API_URL = import.meta.env.VITE_API_URL;

const TaskPage = () => {
    const [tasks, setTasks] = useState([]);
    const [newTask, setNewTask] = useState({ title: "", description: "", priority: "medium", completed: false });
    const [isOpenModel, setIsOpenModel] = useState(false)


    const fetchTasks = async () => {
        const response = await axios.get(`${API_URL}/task`);
        console.log(response.data);
        setTasks(response.data)
    }

    const deleteTask = async (id) => {
        if (confirm('Are you sure to delete?')) {
            const response = await axios.delete(`${API_URL}/task/${id}`);
            if (response.status === 200) {
                setTasks(tasks.filter((task) => task._id !== id));
            }
        }

    }

    const createTask = async () => {
        const response = await axios.post(`${API_URL}/task`, newTask)
        if (response.status === 201) {
            setTasks([...tasks, response.data]);
            setNewTask({ title: "", description: "", priority: "medium", completed: false });
        }
    }

    useEffect(() => {
        fetchTasks()
    }, []);

    return (
        <AdminLayout>
            <div className="grid grid-col-2 justify-end p-2">
                <button className="bg-primary text-white p-2" onClick={() => setIsOpenModel(true)}>Add New Task</button>
            </div>

            <div className=" grid sm:grid-cols-1 md:grid-cols-3  lg:grid-cols-4 gap-5 p-5">
                {
                    tasks.map((task) => (
                        <div key={task._id} className="bg-white p-4 rounded-lg shadow-md">
                            <h2 className="text-lg font-semibold">{task.title}</h2>
                            <p className="text-gray-600">{task.description}</p>
                            <button className="bg-primary text-white p-2" onClick={() => deleteTask(task._id)}>Delete</button>
                        </div>
                    ))
                }
            </div>

            <Modal
                isOpen={isOpenModel}
                onClose={() => setIsOpenModel(false)}
                title="Add New Task">

                <p>This is modal</p>

            </Modal>


        </AdminLayout>

    )
}

export default TaskPage;