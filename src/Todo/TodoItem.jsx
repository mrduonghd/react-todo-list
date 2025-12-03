import { useState } from "react"
import { EditTodo } from "./EditTodo"

export function TodoItem({ completed, id, title, toggleTodo, deleteTodo, updateTodo }) {
    const [isEditing, setIsEditing] = useState(false)

    return (
        <li className="todo-item">
            {isEditing ? (
                <EditTodo id={id} setIsEditing={setIsEditing} title={title} updateTodo={updateTodo} />
            ) : (
                <>
                    <div className="todo-content">
                        <input 
                            type="checkbox" 
                            checked={completed} 
                            onChange={e => toggleTodo(id, e.target.checked)}
                            className="todo-checkbox" 
                        />
                        <label>{title}</label>
                    </div>
                    <div className="todo-buttons">
                        <button 
                            onClick={() => setIsEditing(true)} 
                            className="btn btn-primary"
                        >
                            Sửa
                        </button>
                        <button 
                            onClick={() => deleteTodo(id)} 
                            className="btn btn-danger"
                        >
                            Xóa
                        </button>
                    </div>
                </>
            )}
        </li>
    )
}