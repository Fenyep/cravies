
import './App.css'
import { RouterProvider } from 'react-router/dom'
import { createBrowserRouter } from 'react-router'
import HomePage from './app/home'

function App() {

  return ( 
    <Router />
  )
}

export default App


const router = createBrowserRouter([
  {
    path: "/",
    element: <HomePage />,
  },
]);

const Router = () => {
  return <RouterProvider router={router} />;
};