import React from 'react'

export const NoteForm = ({ note, onChange, onSubmit, onCancel }) => {

    const handleChange = (e) => {
        const { name, value } = e.target;
        onChange({ ...note, [name]: value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(note);
    };
    return <form onSubmit={handleSubmit}>
        <div className="form-group">
            <label>Title:</label>
            <input
                className="form-control"
                name="title"
                value={note.title || ''}
                onChange={handleChange}
                placeholder="Title"
                data-testid="input-title"
            />
        </div>
        <div className="form-group">
            <label>Note:</label>
            <textarea
                className="form-control"
                name="text"
                value={note.text || ''}
                onChange={handleChange}
                placeholder="Text"
                data-testid="input-text"
            />
        </div>
        <div className="form-group">
            <input
                type="button"
                data-testid="cancel-note"
                className="btn btn-default pull-right"
                value="Cancel"
                onClick={onCancel}
            />
            <input
                type="submit"
                data-testid="save-note"
                className="btn btn-default pull-right"
                value="Save"
            />
        </div>
    </form>
}
