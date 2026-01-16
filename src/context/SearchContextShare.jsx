import React from 'react'
import { useState } from 'react'
import { createContext } from 'react'

//1. Create context
export const searchContext = createContext("")


function SearchContextShare({children}) {
// 2. Global state
    const [searchKey, setSearchKey] = useState("")

  return (
    // provide context using provider
    <searchContext.Provider value={{searchKey,setSearchKey}}>
      {
        children
      }
    </searchContext.Provider>
  )
}

export default SearchContextShare
