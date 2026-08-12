import { useEffect, useState } from "react";
import AdminLayout from "../layouts/AdminLayout"
import axios from "axios";
import Modal from "../components/Modal";

const API_URL = import.meta.env.VITE_API_URL;

const TaskPage = () => {
    const [tasks, setTasks] = useState([]);
    const [formData, setFormData] = useState({ title: '', description: '', priority: '', completed: false })
    const [isOpenModel, setIsOpenModel] = useState(false)
    const [isEdit, setIsEdit] = useState(false)
    const [taskId, setTaskId] = useState(null)
    const [summaries, setSummaries] = useState({});
    const [loadingTaskId, setLoadingTaskId] = useState(null);

    const fetchTasks = async () => {
        const response = await axios.get(`${API_URL}/task`, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem('token')}`,
            },
        });
        console.log(response.data);
        setTasks(response.data)
    }

    const deleteTask = async (id) => {
        if (confirm('Are you sure to delete?')) {
            const response = await axios.delete(`${API_URL}/task/${id}`, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`,
                },
            });
            if (response.status === 200) {
                setTasks(tasks.filter((task) => task._id !== id));
            }
        }
    }

    const summarizeTask = async (id) => {
        try {
            setLoadingTaskId(id);
            const response = await axios.get(`${API_URL}/task/summarize/${id}`, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`,
                }
            });

            setSummaries((prev) => ({
                ...prev,
                [id]: response.data.summary
            }));
        } catch (error) {
            console.error('Error summarizing task:', error);
        } finally {
            setLoadingTaskId(null);
        }
    };

    const editTask = async (task) => {
        setFormData(task);
        setTaskId(task._id);
        setIsEdit(true);
        setIsOpenModel(true);
    }

    const updateTask = async (id) => {
        const response = await axios.put(`${API_URL}/task/${id}`, formData, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem('token')}`,
            },
        });
        if (response.status === 200) {
            setTasks(tasks.map((task) => task._id === id ? response.data : task));
        }
    }


    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value,
        }));
    };

    const handelSubmit = async (e) => {
        e.preventDefault();
        if (isEdit) {
            await updateTask(taskId);
        } else {
            await createTask(formData);
        }
        setIsOpenModel(false);
        setFormData({ title: '', description: '', priority: '', completed: false })
    }

    const openModel = () => {
        setIsOpenModel(true);
        setIsEdit(false)
        setFormData({ title: '', description: '', priority: '', completed: false })
    }


    useEffect(() => {
        fetchTasks()
    }, []);

    return (
        <AdminLayout>
            <div className="grid grid-col-2 justify-end p-2">
                <button className="bg-primary text-white p-2" onClick={() => openModel()}>Add New Task</button>
            </div>

            <div className=" grid sm:grid-cols-1 md:grid-cols-3  lg:grid-cols-4 gap-5 p-5">
                {
                    tasks.map((task) => (
                        <div key={task._id} className="bg-white p-4 rounded-lg shadow-md">
                            <h2 className="text-lg font-semibold">{task.title}</h2>
                            <p className="text-gray-600">{task.description}</p>
                            <div className="flex gap-5">
                                <button className="bg-primary text-white p-2 rounded-md " onClick={() => deleteTask(task._id)}>Delete</button>
                                <button className="bg-primary text-white p-4 rounded-md" onClick={() => editTask(task)}>Edit</button>
                                <button className="bg-primary text-white p-4 rounded-md" onClick={() => summarizeTask(task._id)}>Get Summary</button>
                            </div>
                            {summaries[task._id] && (
                                <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-md text-sm text-gray-700">
                                    <span className="font-semibold text-blue-900 block mb-1">Summary:</span>
                                    {summaries[task._id]}
                                </div>
                            )}
                        </div>
                    ))
                }
            </div>

            <Modal
                isOpen={isOpenModel}
                onClose={() => setIsOpenModel(false)}
                title="Task">

                <form onSubmit={handelSubmit}>

                    <div className="flex flex-col gap-4 mt-2">

                        <div className="flex flex-col gap-1">
                            <label className="text-sm font-medium text-stone-700">Title</label>
                            <input
                                type="text"
                                name="title"
                                value={formData.title}
                                onChange={handleChange}
                                className="w-full rounded-md border border-stone-600 bg-stone-200 px-3 py-2 text-black placeholder-stone-400 focus:border-primary focus:outline-none"
                                placeholder="Enter Task Name"
                            />
                        </div>


                        <div className="flex flex-col gap-1">
                            <label className="text-sm font-medium text-stone-700">Description</label>
                            <input
                                type='text'
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                className="w-full rounded-md border border-stone-600 bg-stone-200 px-3 py-2 text-black placeholder-stone-400 focus:border-primary focus:outline-none"
                                placeholder="Enter Task Description"
                            />
                        </div>


                        <div className="flex flex-col gap-1">
                            <label className="block text-sm font-semibold text-gray-700 mb-1">Priority</label>
                            <select
                                name="priority"
                                value={formData.priority}
                                onChange={handleChange}
                                className="w-full border border-gray-300 rounded-md p-2 bg-white text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                            >
                                <option value="low">Low</option>
                                <option value="medium">Medium</option>
                                <option value="high">High</option>
                            </select>
                        </div>


                        <div className="flex flex-col gap-1">
                            <input
                                type="checkbox"
                                id="completed"
                                name="completed"
                                checked={formData.completed}
                                onChange={handleChange}
                                className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500 accent-blue-600 cursor-pointer"
                            />
                            <label htmlFor="completed" className="ml-2 text-sm font-medium text-gray-700 cursor-pointer select-none">
                                Mark as Completed
                            </label>
                        </div>

                        <button type='submit' className="mt-2 w-full bg-primary hover:bg-secondary text-white font-semibold py-2 rounded-md transition-colors cursor-pointer">
                            Submit
                        </button>

                    </div>

                </form>

            </Modal>


        </AdminLayout>

    )
}

export default TaskPage;