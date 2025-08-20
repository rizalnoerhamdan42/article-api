import React, { useEffect, useState } from 'react'
import axios from 'axios'

export default function EditPost({ match, history }) {
    const [form, setForm] = useState({ title: '', content: '', category: '', status: '' })
    const apiBase = 'http://localhost:8585/api'
    const id = match.params.id

    useEffect(() => {
        axios.get(`${apiBase}/article/${id}`).then(res => setForm(res.data))
    }, [id])

    const submit = async (status) => {
        await axios.put(`${apiBase}/article/${id}`, { ...form, status })
        history.push('/')
    }

    return (
        <div>
            <h3>Edit Post</h3>
            <div className="form-group">
                <label>Title</label>
                <input className="form-control" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} />
            </div>
            <div className="form-group">
                <label>Content</label>
                <textarea className="form-control" rows="6" value={form.content} onChange={e => setForm({ ...form, content: e.target.value })}></textarea>
            </div>
            <div className="form-group">
                <label>Category</label>
                <input className="form-control" value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} />
            </div>
            <button className="btn btn-success mr-2" onClick={() => submit('publish')}>Publish</button>
            <button className="btn btn-secondary" onClick={() => submit('draft')}>Draft</button>
        </div>
    )
}
