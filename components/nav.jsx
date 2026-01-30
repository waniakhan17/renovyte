"use client";
import { useState } from 'react'
import { ArrowDownRight, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
const Navbar = () => {
  const pathname = usePathname(); // get current URL path
    const [open, setOpen] = useState(false);
    const menuItems = ["services", "projects", "about"]
    return (
        <nav className='px-7 p-5 shadow-md flex justify-between items-center bg-white sticky top-0 z-50'>
            <div>
                <h1 className='text-2xl font-bold'><a href="/">Renovyte</a></h1>
            </div>
            <div className='hidden md:flex space-x-9 items-center'>
                <ul className="flex space-x-9">
                    {menuItems.map((item) => (
                        <li key={item} className="text-lg uppercase cursor-pointer transition">
                            <Link
                                href={`/${item}`}
                                className={`transition ${pathname === `/${item}`
                                        ? "underline decoration-2 decoration-[#8f8348] font-bold text-black"
                                        : "hover:underline text-black"
                                    }`}
                            >
                                {item.toUpperCase()}
                            </Link>
                        </li>
                    ))}
                </ul>
                <button className="group bg-[#8f8348] text-white font-bold px-6 py-3 w-52 rounded-xl shadow-md hover:bg-white hover:text-black  transition duration-300 flex items-center justify-center gap-2">
                    <a href="/get-a-quote">GET A QUOTE</a>
                    <ArrowDownRight size={18} className='rotate-0 transition-transform duration-500 group-hover:rotate-[316deg]' />
                </button>
            </div>

            {/* mobile menu icon*/}
            <button onClick={() => setOpen(!open)} className='md:hidden text-black'>
                {
                    open ? <X size={28} /> : <Menu size={28} />
                }
            </button>

            {/* mobile menu */}
            {
                open && (
                    <div className="absolute top-full left-0 w-full bg-white shadow-lg md:hidden">
                        <ul className="flex flex-col items-center gap-6 py-6">
                            {
                                menuItems.map((item) => (
                                    <li key={item} className="text-lg uppercase font-medium">
                                        <Link
                                            href={`/${item}`}
                                            className={`${pathname === `/${item}`
                                                ? "underline decoration-2 decoration-[#8f8348] font-bold text-black"
                                                : "hover:underline text-black"
                                                }`}
                                            onClick={() => setOpen(false)}
                                        >
                                            {item.toUpperCase()}
                                        </Link>
                                    </li>
                                ))
                            }
                            <button className="group bg-[#8f8348] text-white font-bold px-6 py-3 w-48 rounded-xl shadow-md hover:bg-white hover:text-black  transition duration-300 flex items-center justify-center gap-2">
                                <a href="/get-a-quote">GET A QUOTE</a>
                                <ArrowDownRight size={18} className='rotate-0 transition-transform duration-500 group-hover:rotate-[316deg]' />
                            </button>
                        </ul>
                    </div>
                )
            }
        </nav>
    )
}

export default Navbar