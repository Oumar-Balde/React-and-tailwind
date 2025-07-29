import { useState } from "react"
import { BiHelpCircle, BiMessage, BiUser } from "react-icons/bi"
import { FcServices } from "react-icons/fc"
import { GoSignOut } from "react-icons/go"
import { HiOutlineMenuAlt3 } from "react-icons/hi"
import { NavLink, Outlet, useNavigation } from "react-router-dom"
import { MdDashboard } from "react-icons/md"

import { Input } from "./forms/Input"

const menus = [
    { name: "Dashbord", link: '/dashbord', icon: MdDashboard },
    { name: "TodoList", link: '/todo', icon: BiUser },
    { name: "Utilisateurs", link: '/utilisateur', icon: BiUser },
    { name: "Messages", link: '/message', icon: BiMessage },
    { name: "Services", link: '/service', icon: FcServices, margin: true },
    { name: "Help", link: 'help', icon: BiHelpCircle },
    { name: "Se deconnecter", link: 'signout', icon: GoSignOut },
]
export function Layout() {
    const { state } = useNavigation()
    const [search, setSearch] = useState("")
    const [open, setopen] = useState(true)
    return <main className="flex relative w-screen overflow-x-hidden">
        <section className={`${open ? 'w-72 min-w-72' : 'w-16'} min-h-screen bg-gray-900 text-gray-100 `}>
            <div className="flex justify-between items-center py-4 px-3 ">
                <h1 className={`${open ? '' : 'hidden'} text-xl italic uppercase font-extrabold`}>Alpha oumar</h1>
                <HiOutlineMenuAlt3 size={28}
                    className="cursor-pointer duration-500 transition-all "
                    onClick={() => setopen(!open)} />
            </div>
            <nav className="mt-4 ">
                <ul className="flex flex-col gap-2 ">
                    {menus.map((menu, i) => (
                        <li key={i} className={`${menu.margin ? 'mt-6' : ""} `}>
                            <NavLink to={menu.link}
                                className={({ isActive }) => `${open ? 'w-72 min-w-72' : 'w-16'} flex gap-4 hover:bg-gray-700 text-md py-2 px-4 items-center ${isActive ? "bg-gray-700 text-gray-100 font-semibold" : ""}`} >
                                <menu.icon size={26} className="cursor-pointer" />
                                <div className={`${!open ? 'hidden' : ''} whitespace-pre text-sm`}>
                                    {menu.name}
                                </div>
                            </NavLink>
                        </li>
                    ))
                    }
                </ul>
            </nav>
        </section>
        <section className=" text-zinc-900 w-full">
            <div className="flex gap-4 justify-between items-center font-semibold bg-linear-to-bl to-gray-700 from-gray-500 shadow-sm px-4 py-2 text-gray-300">
                <h1>Dashbord</h1>
                <div className="hidden sm:inline-block">
                    React and TailwindCSS
                </div>
                <div>
                    <Input
                        value={search}
                        placeholder={"Search..."}
                        onChange={setSearch}
                    />
                </div>
            </div>
            {state === "loading" && <Spinner />}
            <Outlet />
        </section>
    </main>
}

const Spinner = () => {
    return <div className="flex justify-center p-4 bg-gray-900 rounded-sm absolute top-10 left-1/2  z-10">
        <div className="loading-spinner loading loading-xl text-blue-700"></div>
    </div>
}