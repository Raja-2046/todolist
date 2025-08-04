import { useDispatch, useSelector } from "react-redux";
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import { createTask } from "../slices/task";
import { useState } from "react";


function AddTask() {
    const dispatch = useDispatch();
    const tasks = useSelector(state => state.task.tasks);
    const [description, setDescption] = useState('');
    const maxId = tasks.reduce((max, current) => (current.id > max ? current.id : max), 0);
    const addTask = () => {
        dispatch(createTask({id: maxId + 1, description, isDone: false }));
        setDescption('');
    }
  return (
    <div className='container m-auto w-50 mt-5'>
      <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
        {/* <Form.Label>Task Description</Form.Label> */}
        <Form.Control type="text" placeholder="Task" value={description} onChange={(event) => setDescption(event.target.value)}/>
        <Button className='m-2' variant="primary" onClick={addTask}>Add Task</Button>
      </Form.Group>
    </div>
  );
}

export default AddTask;