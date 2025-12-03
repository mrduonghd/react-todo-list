import { useState } from "react"

export function EditTodo({id, setIsEditing, title, updateTodo}) {
    const [editedTitle, setEditedTitle] = useState(title)

    function handleSubmit(e) {
        e.preventDefault()
        updateTodo(id, editedTitle)
        setIsEditing(false)
    }

    return (
        <form onSubmit={handleSubmit} className="edit-form">
                    <input
                        type="text"
                        value={editedTitle}
                        onChange={e => setEditedTitle(e.target.value)}
                        className="edit-input"
                    />
                    <div className="edit-buttons">
                        <button type="submit" className="btn btn-success">Lưu</button>
                        <button 
                            type="button" 
                            className="btn btn-secondary"
                            onClick={() => {
                                setIsEditing(false)
                                setEditedTitle(title)
                            }}
                        >
                            Hủy
                        </button>
                    </div>
                </form>
    )
}