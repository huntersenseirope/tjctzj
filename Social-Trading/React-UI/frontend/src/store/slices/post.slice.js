// free signals: https://194-242-56-10.sslip.io/m/gh
import {createSlice} from '@reduxjs/toolkit'

export const PostSlice = createSlice({
    name: 'post',
    initialState: {
        postsList: {},
        selectedPost: {},
        modalPost: {}
    },
    reducers: {
        setPostList: (state, action) => {
            state.postsList = action.payload;
        },
        setSelectedPost: (state, action) => {
            state.selectedPost = action.payload
        },
        setModalPost: (state, action) => {
            state.modalPost = action.payload
        }
    },
})

// Action creators are generated for each case reducer function
export const {setPostList, setSelectedPost, setModalPost} = PostSlice.actions

export default PostSlice.reducer


