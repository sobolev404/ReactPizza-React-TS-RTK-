import { createSlice } from '@reduxjs/toolkit'

export interface FilterState {
  activeCategoryIndex: number,
  activeSortOptionIndex: number
}

const initialState: FilterState = {
  activeCategoryIndex: 0,
  activeSortOptionIndex: 0
}

export const filterSlice = createSlice({
  name: 'filter',
  initialState,
  reducers: {
    setActiveCategoryIndex: (state, action): void => {
      state.activeCategoryIndex = action.payload
    },
    setActiveSortOptionIndex: (state, action): void => {
      state.activeSortOptionIndex = action.payload
    },
  },
})

// Action creators are generated for each case reducer function
export const { setActiveCategoryIndex, setActiveSortOptionIndex } = filterSlice.actions

export default filterSlice.reducer