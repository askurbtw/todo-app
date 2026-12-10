import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './App.css'
import TodoPage from './pages/TodoPage'
import LoginPage from './pages/LoginPage'
import SignupPage from './pages/SignupPage'

function App() {
  
  const router = createBrowserRouter([
    {
      path: '/',
      element: <TodoPage/>
    },
    {
      path: '/login',
      element: <LoginPage/>
    },
    {
      path: '/signup',
      element: <SignupPage/>
    }
  ])
  return (
    <>
     <RouterProvider router={router}/>
    </>
  )
}

export default App
