import { createContext, ReactNode, useContext, useState } from "react";

interface listType{
    title: string
}
type Prop = {
    children : ReactNode
}
type ListContextType = {
    lists : listType[] 
    setLists : (list:listType[]) => void
}

const ListsContext = createContext<ListContextType | undefined>(undefined);

export const ListsProvider = ({children} : Prop) => {
    const [lists, setLists] = useState<listType[]>([])
    return(
        <ListsContext.Provider value={{lists,setLists}}>
            {children}
        </ListsContext.Provider>
    )
}

export const useLists = () => {
  const context = useContext(ListsContext)
  if(context === undefined){
    throw new Error('useLists must be used within a ListsProvider');
  }
  return context 
} 

