import { useDispatch, useSelector } from 'react-redux'
import { useEffect } from 'react'
import { fetchUsers, fetchDeleteUsers } from './components/redux/slice'
import './App.css'

function App() {
  const dispatch = useDispatch()
  const { users, loading, error } = useSelector(state => state.todo)

  useEffect(() => {
    dispatch(fetchUsers())
  }, [dispatch])

  if (loading) return <p>Загрузка...</p>
  if (error) return <p>Ошибка: {error}</p>

  return (
    <div className="app-container">
      <h2 className="app-title">TodoList with Redux</h2>
      <ul className="users-list">
        {users.map(user => (
          <li key={user.id} className="user-item">
            <span className="user-name">{user.name}</span>
            <button
              className="delete-btn"
              onClick={() => dispatch(fetchDeleteUsers(user.id))}
            >
              Удалить
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App
