import { create } from 'zustand'

const useSearch = create((set) => ({
  search:"",
  setSearch: (value) => set(({search: value})) 
}))

export default useSearch