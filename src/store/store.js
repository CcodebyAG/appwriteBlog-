import { configureStore } from '@reduxjs/toolkit'
import authSlice from '../store/authSlice'  // ✅ import your reducer

const store = configureStore({
    reducer: {
        auth: authSlice  // ✅ add reducer
    }
})

export default store