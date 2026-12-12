
import { BiShoppingBag } from "react-icons/bi";
import { Link } from "react-router-dom";

export default function Header() {
    return (
        <header className="w-full h-[85px] bg-primary flex relative shadow-lg border-b border-purple-500/20">

            <div className="w-[90%] h-full mx-auto flex justify-between items-center relative">

                {/* Logo */}
                <Link to="/" className="text-white text-2xl font-bold tracking-wider">
                    I<span className="text-purple-400">Computers.</span>
                </Link>

                {/* Navigation - Center */}
                <nav className="absolute left-1/2 -translate-x-1/2 flex items-center gap-12 text-[17px] font-medium text-purple-100">

                    <Link to="/" className="hover:text-purple-400 transition duration-300">
                        Home
                    </Link>

                    <Link to="/products" className="hover:text-purple-400 transition duration-300">
                        Products
                    </Link>

                    <Link to="/about" className="hover:text-purple-400 transition duration-300">
                        About
                    </Link>

                    <Link to="/contacts" className="hover:text-purple-400 transition duration-300">
                        Contacts
                    </Link>

                </nav>

                {/* Shopping Cart - Right End */}
                <Link to="/cart" className="text-white text-2xl hover:text-purple-400 transition duration-300">
                    <BiShoppingBag />
                </Link>

            </div>
        </header>
    );
}
