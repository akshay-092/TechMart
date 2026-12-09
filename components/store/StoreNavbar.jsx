'use client'
import Link from "next/link"
import { ShoppingBag } from "lucide-react"

const StoreNavbar = () => {


    return (
        <div className="flex items-center justify-between px-12 py-3 border-b border-slate-200 transition-all">
            <Link href="/" className="flex items-center gap-2 text-slate-700">
                <ShoppingBag className="text-violet-600" size={28} />
                <span className="text-xl font-semibold">
                    <span className="text-violet-600">Tech</span>Mart
                </span>
                <p className="text-xs font-semibold px-2 py-0.5 rounded-full text-white bg-violet-500">
                    Store
                </p>
            </Link>
            <div className="flex items-center gap-3">
                <p>Hi, Seller</p>
            </div>
        </div>
    )
}

export default StoreNavbar