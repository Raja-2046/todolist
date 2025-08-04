import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Button from 'react-bootstrap/Button';
import AddTask from "./Addtask";
import { deleteTask, editTask } from "../slices/task";


function ListTask () {
    const dispatch = useDispatch();
    const tasks = useSelector(state => state.task.tasks);
    const [show, setShow] = useState(false)
    console.log('tasksssss', tasks);
    const showAddTask = () => {
        setShow(true);
    }
    const editCurrentTask = (id, isComplete) => {
        dispatch(editTask({id, isDone: isComplete ? false : true}))
    }
    const deleteCurrentTask = (id) => {
        dispatch(deleteTask({ id }))
    }
    return (
        <div>
            <Button variant="secondary" onClick={showAddTask}>Add Task</Button>
            {show && (
                <AddTask />
            )}
            {tasks.map((t) => (
                <div className="d-flex container m-auto w-50 mt-5">
                    <p className={t.isDone ? 'text-decoration-line-through' : ''}>{t.description}</p>
                    {t.isDone ? (
                        <Button variant="success" onClick={() => editCurrentTask(t.id, true)}>Make Not Done</Button>
                    ) : (
                        <Button variant="success" onClick={() => editCurrentTask(t.id)}>Make Done</Button>
                    )}
                    <Button variant="danger" onClick={() => deleteCurrentTask(t.id)}>Delete</Button>
                </div>
            ))}
        </div>
    )
}

export default ListTask;