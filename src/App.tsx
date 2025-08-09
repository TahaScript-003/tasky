import { RouterProvider } from 'react-router-dom'
import './App.css'
import { AppRoutes } from './routes/AppRoutes'
import { ListsProvider } from './contexts/ListsContext'
import { TasksProvider } from './contexts/TasksContext'
// import { useEffect } from 'react';
// import { supabase } from './services/supabase.js'
// const fetchData = async () => {
//   console.log(
//   await supabase.from('tasks').select('*')

//   );1
  
// }
// useEffect(() => {
//   fetchData();
// }, []);

function App() {
  
  return (
    <>
    <ListsProvider>
      <TasksProvider>
        <RouterProvider router={AppRoutes}></RouterProvider>
      </TasksProvider>
    </ListsProvider>
    </>
  )
}

export default App
