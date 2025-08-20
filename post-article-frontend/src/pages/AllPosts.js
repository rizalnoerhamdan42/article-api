import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'
import { FaEdit, FaTrash } from 'react-icons/fa'

export default function AllPosts() {
    const [posts, setPosts] = useState([])
    const [tab, setTab] = useState('publish')
    const apiBase = 'http://localhost:8585/api'

    const fetchPosts = async () => {
        const { data } = await axios.get(`${apiBase}/article/50/0`)
        setPosts(data.data)
    }

    const moveToTrash = async (id) => {
        await axios.put(`${apiBase}/article/${id}`, { status: 'thrash' })
        fetchPosts()
    }

    useEffect(() => { fetchPosts() }, [])

    const filtered = posts.filter(p => p.status === tab)

    return (
        <div>
            <ul className="nav nav-tabs mb-3">
                <li className="nav-item">
                    <button className={`nav-link ${tab === 'publish' ? 'active' : ''}`} onClick={() => setTab('publish')}>Published</button>
                </li>
                <li className="nav-item">
                    <button className={`nav-link ${tab === 'draft' ? 'active' : ''}`} onClick={() => setTab('draft')}>Drafts</button>
                </li>
                <li className="nav-item">
                    <button className={`nav-link ${tab === 'thrash' ? 'active' : ''}`} onClick={() => setTab('thrash')}>Trashed</button>
                </li>
            </ul>

            <table className="table table-bordered">
                <thead><tr><th>Title</th><th>Category</th><th>Action</th></tr></thead>
                <tbody>
                    {filtered.map(p => (
                        <tr key={p.id}>
                            <td>{p.title}</td>
                            <td>{p.category}</td>
                            <td>
                                {tab !== 'thrash' && (
                                    <>
                                        <Link to={`/edit/${p.id}`} className="btn btn-sm btn-primary mr-2"><FaEdit /></Link>
                                        <button className="btn btn-sm btn-danger" onClick={() => moveToTrash(p.id)}><FaTrash /></button>
                                    </>
                                )}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}
