import { createSlice } from '@reduxjs/toolkit'

const initialState = {
    status: false,
    userData: null,
    posts: []  // ✅ add posts to store
}

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        login: (state, action) => {
            state.status = true
            state.userData = action.payload.userData
        },
        logout: (state) => {
            state.status = false
            state.userData = null
            state.posts = []  // ✅ clear posts on logout
        },
        setPosts: (state, action) => {  // ✅ add setPosts action
            state.posts = action.payload
        }
    }
})

export const { login, logout, setPosts } = authSlice.actions
export default authSlice.reducer