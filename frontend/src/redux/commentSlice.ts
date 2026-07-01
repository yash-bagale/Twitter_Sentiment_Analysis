import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

interface Comment {
  _id: string;
  content: string;
  sentiment: 'positive' | 'negative' | 'neutral';
  summary: string;
  isSpam: boolean;
  createdAt: string;
}

interface CommentState {
  comments: Comment[];
  loading: boolean;
  error: string | null;
}

const initialState: CommentState = {
  comments: [],
  loading: false,
  error: null,
};

const commentSlice = createSlice({
  name: 'comments',
  initialState,
  reducers: {
    fetchStart: (state) => { state.loading = true; },
    setComments: (state, action: PayloadAction<Comment[]>) => {
      state.comments = action.payload;
      state.loading = false;
    },
    addComment: (state, action: PayloadAction<Comment>) => {
      state.comments.unshift(action.payload);
    },
    fetchError: (state, action: PayloadAction<string>) => {
      state.error = action.payload;
      state.loading = false;
    }
  },
});

export const { fetchStart, setComments, addComment, fetchError } = commentSlice.actions;
export default commentSlice.reducer;