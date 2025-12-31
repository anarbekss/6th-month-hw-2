import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'

export const fetchUsers = createAsyncThunk(
  'users/fetchUsers',
  async () => {
    const res = await fetch('https://jsonplaceholder.typicode.com/users')
    return res.json()
  },
  
)
export const fetchDeleteUsers = createAsyncThunk(
    'users/DeleteUsers',
    async (id) => {
        const res = await fetch('https://jsonplaceholder.typicode.com/users/${id}', {
            method: 'DELETE'

     } )
     return id
    }
)

const todoSlice = createSlice({
  name: 'users',
  initialState: {
    users: [],
    loading: false,
    error: null
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.loading = true
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.loading = false
        state.users = action.payload
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message
      })
      .addCase(fetchDeleteUsers.fulfilled, (state, action ) => {
        state.users = state.users.filter(user => user.id !== action.payload)
      })
  }
})

export default todoSlice.reducer
