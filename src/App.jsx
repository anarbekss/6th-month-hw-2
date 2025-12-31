// import { useDispatch, useSelector } from 'react-redux'
// import { fetchUsers, } from './components/redux/slice'

import { useEffect } from 'react'
import {ZusTodoStore} from './components/zustand/ZusTodoStore'

import './App.css'

function App() {
  // const dispatch = useDispatch()
  // const { users, loading, error } = useSelector(state => state.todo)


  // useEffect(() => {
    //   dispatch(fetchUsers())
    // }, [dispatch])
    
    const {loading, error, users, fetchUsers} = ZusTodoStore()
    useEffect(() => {
      fetchUsers()
    }, [])
    if (loading) return <p>Загрузка...</p>
    if (error) return <p>Ошибка: {error}</p>
  
    
    
  return (
    <div className="app-container">
      <h2 className="app-title">TodoList with Zustand</h2>
      <ul className="users-list">
        {users.map(user => (
          <li key={user.id} className="user-item">
            <span className="user-name">{user.name}</span>
            
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App
