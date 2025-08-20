import React, { useEffect, useState } from 'react'
import axios from 'axios'

export default function Preview() {
  const [posts, setPosts] = useState([])
  const [page, setPage] = useState(0)
  const [limit] = useState(5)
  const apiBase = 'http://localhost:8585/api'

  const fetchPosts = async () => {
    const { data } = await axios.get(`${apiBase}/article/100/0`)
    const published = data.data.filter(p => p.status === 'publish')
    setPosts(published)
  }

  useEffect(() => { fetchPosts() }, [])

  const paginated = posts.slice(page * limit, page * limit + limit)

  return (
    <div>
      <h3>Preview Blog</h3>
      {paginated.map(p => (
        <div key={p.id} className="card mb-3">
          <div className="card-body">
            <h5>{p.title}</h5>
            <p>{p.content.substring(0, 200)}...</p>
            <span className="badge badge-info">{p.category}</span>
          </div>
        </div>
      ))}
      <div className="d-flex justify-content-between">
        <button className="btn btn-outline-primary" disabled={page === 0} onClick={() => setPage(page - 1)}>Prev</button>
        <button className="btn btn-outline-primary" disabled={(page + 1) * limit >= posts.length} onClick={() => setPage(page + 1)}>Next</button>
      </div>
    </div>
  )
}
