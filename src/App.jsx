import { createBrowserRouter, RouterProvider } from "react-router-dom"
import { Layout } from "./composants/Navigation"
import { Dashbord } from "./pages/Dashbord"
import { User } from "./pages/Users"
import { TodoList } from "./pages/TodoList"
import { Service } from "./pages/Service"
import { SignOut } from "./pages/SignOut"
import { Help } from "./pages/Help"


const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        path: 'dashbord',
        element: <Dashbord />,
      },
      {
        path: 'message',
        element: <h1 className="text-3xl text-primary p-4">Messages</h1>
      },
      {
        path: 'todo',
        element: <TodoList/>
      },
      {
        path: 'utilisateur',
        element: <User />

      },
      {
        path: 'service',
        element: < Service />
      },
      {
        path: 'help',
        element: < Help/>
      },
       {
        path: 'signout',
        element: < SignOut/>
      }

    ]

  }
])
function App() {
  return (
    <RouterProvider router={router} />
  )

}
export default App
