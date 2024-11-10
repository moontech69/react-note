import React, { useState, useEffect } from 'react'

import { NotesList } from './NotesList'
import { NoteForm } from './NoteForm'

export const App = (props) => {
    const { service } = props

    const [notes, setNotes] = useState([])
    const [selected, setSelected] = useState(null)

    useEffect(() => {
        const fetchNotes = async () => {
            try {
                const notesData = await service.getNotes();
                setNotes(notesData);
            } catch (error) {
                console.error("Error fetching notes:", error);
            }
        };
        fetchNotes();
    }, [service]);

    // Select new empty note
    function newNote() {
        setSelected({ id: null, title: '', text: '' });
    }

    // Set note as selected
    function onSelect(note) {
        setSelected(note);
    }

    // Save note to service
    async function onSubmit(note) {
        try {
            await service.saveNote(note);
            const updatedNotes = await service.getNotes();
            setNotes(updatedNotes);
            setSelected(null);
        } catch (error) {
            console.error("Error saving note:", error);
        }
    }

    // Unselect note
    function onCancel() {
        setSelected(null);
    }

    return (
        <div className="container">
            <div className="row">
                <div className="col-md-12">
                    <h1>React notes</h1>
                </div>
            </div>
            <div className="row">
                <div className="col-md-4">
                    <NotesList notes={notes} onSelect={onSelect} selected={selected} />
                </div>
                <div className="col-md-8">
                    {selected ? (
                        <NoteForm
                            note={selected}
                            onChange={setSelected}
                            onSubmit={onSubmit}
                            onCancel={onCancel}
                        />
                    ) : (
                        <button data-testid="new-note" onClick={newNote}>New Note</button>
                    )}
                </div>
            </div>
        </div>
    )
}
