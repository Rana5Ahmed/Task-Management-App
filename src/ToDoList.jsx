    import React , { useState,useRef } from "react";

        function ToDoList() {
            const [tasks, setTasks] = useState([]);
            const [editIndex, setEditIndex] = useState(null);
            const [editText, setEditText] = useState('');
            const inputRef = useRef(null);

            const addTask = (e) => {
                e.preventDefault();
                const newTask = inputRef.current.value.trim();
                if (newTask === '') {
                    inputRef.current.placeholder = 'Please enter a valid task';
                    inputRef.current.classList.add('border-red-500', 'animate-shake');
                    setTimeout(() => inputRef.current.classList.remove('animate-shake'), 500);
                    return;
                }
                setTasks([...tasks, newTask]);
                inputRef.current.value = '';
                inputRef.current.placeholder = 'Enter a Task';
                inputRef.current.classList.remove('border-red-500');
                inputRef.current.focus();
            };

            const removeTask = (index) => {
                setTasks(tasks.filter((_, i) => i !== index));
                if (editIndex === index) setEditIndex(null);
            };

            const startEditing = (index, task) => {
                setEditIndex(index);
                setEditText(task);
            };

            const saveEdit = (index) => {
                if (editText.trim() === '') return;
                const newTasks = [...tasks];
                newTasks[index] = editText.trim();
                setTasks(newTasks);
                setEditIndex(null);
                setEditText('');
            };

            const moveTask = (index, direction) => {
                const newTasks = [...tasks];
                const newIndex = direction === 'up' ? index - 1 : index + 1;
                
                if (newIndex < 0 || newIndex >= tasks.length) return;
                
                const temp = newTasks[index];
                newTasks[index] = newTasks[newIndex];
                newTasks[newIndex] = temp;
                setTasks(newTasks);
            };

            const handleKeyPress = (e, index) => {
                if (e.key === 'Enter') {
                    saveEdit(index);
                } else if (e.key === 'Escape') {
                    setEditIndex(null);
                    setEditText('');
                }
            };

            return (
                <div className="min-h-screen bg-gradient-to-br from-gray-800 via-gray-900 to-indigo-950 p-8 fade-in">
                    <div className="max-w-4xl mx-auto bg-white/5 backdrop-blur-xl rounded-3xl shadow-2xl p-8">
                        <h1 className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 text-center mb-12 drop-shadow-xl">
                            Task Manager
                        </h1>
                        
                        <div className="flex gap-4 mb-10">
                            <input
                                ref={inputRef}
                                type="text"
                                placeholder="Enter a Task"
                                className="flex-1 p-4 rounded-2xl text-center text-xl bg-white/10 backdrop-blur-md text-white placeholder-gray-300 border-2 border-white/20 focus:border-blue-400 focus:ring-2 focus:ring-blue-400/50 outline-none transition-all duration-300 hover-scale"
                                onKeyPress={(e) => e.key === 'Enter' && addTask(e)}
                            />
                            <button
                                onClick={addTask}
                                className="px-8 py-4 bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-2xl hover:from-blue-600 hover:to-indigo-600 transition-all duration-300 font-semibold shadow-lg hover:shadow-xl hover-scale"
                            >
                                Add Task
                            </button>
                        </div>

                        <ul className="space-y-4">
                            {tasks.map((task, index) => (
                                <li
                                    key={index}
                                    className="flex items-center bg-white/10 backdrop-blur-md p-5 rounded-2xl shadow-lg justify-between task-slide-in hover:bg-white/15 transition-all duration-300 hover-scale"
                                >
                                    {editIndex === index ? (
                                        <input
                                            type="text"
                                            value={editText}
                                            onChange={(e) => setEditText(e.target.value)}
                                            onKeyDown={(e) => handleKeyPress(e, index)}
                                            className="flex-1 p-3 rounded-lg bg-white/5 text-white border-2 border-blue-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-400/50 outline-none transition-all duration-200"
                                            autoFocus
                                        />
                                    ) : (
                                        <span className="flex-1 text-lg font-medium text-gray-100">
                                            {task}
                                        </span>
                                    )}
                                    <div className="flex gap-3">
                                        {editIndex === index ? (
                                            <button
                                                onClick={() => saveEdit(index)}
                                                className="px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-lg hover:from-green-600 hover:to-emerald-600 transition-all duration-200 shadow-md hover:shadow-lg hover-scale"
                                            >
                                                Save
                                            </button>
                                        ) : (
                                            <button
                                                onClick={() => startEditing(index, task)}
                                                className="px-4 py-2 bg-gradient-to-r from-yellow-500 to-amber-500 text-white rounded-lg hover:from-yellow-600 hover:to-amber-600 transition-all duration-200 shadow-md hover:shadow-lg hover-scale"
                                            >
                                                Edit
                                            </button>
                                        )}
                                        <button
                                            onClick={() => removeTask(index)}
                                            className="px-4 py-2 bg-gradient-to-r from-red-500 to-rose-500 text-white rounded-lg hover:from-red-600 hover:to-rose-600 transition-all duration-200 shadow-md hover:shadow-lg hover-scale"
                                        >
                                            Delete
                                        </button>
                                        <button
                                            onClick={() => moveTask(index, 'up')}
                                            disabled={index === 0}
                                            className="p-2 bg-white/10 rounded-lg hover:bg-white/20 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 hover-scale"
                                        >
                                            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 15l7-7 7 7" />
                                            </svg>
                                        </button>
                                        <button
                                            onClick={() => moveTask(index, 'down')}
                                            disabled={index === tasks.length - 1}
                                            className="p-2 bg-white/10 rounded-lg hover:bg-white/20 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 hover-scale"
                                        >
                                            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                                            </svg>
                                        </button>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            );
        }

export default ToDoList