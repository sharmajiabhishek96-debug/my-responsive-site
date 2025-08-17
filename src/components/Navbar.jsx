import { useState } from 'react';
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/solid';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => {
        setIsOpen(!isOpen);
    };

    return (
        <nav className="bg-white shadow-lg p-4 sticky top-0 z-50">
            <div className="container mx-auto flex justify-between items-center">
                <div className="text-2xl font-bold text-gray-800">
                    MySite
                </div>

                {/* Desktop Menu */}
                <div className="hidden md:flex space-x-4">
                    <a href="#" className="text-gray-600 hover:text-blue-500 transition duration-300">Home</a>
                    <a href="#" className="text-gray-600 hover:text-blue-500 transition duration-300">Services</a>
                    <a href="#" className="text-gray-600 hover:text-blue-500 transition duration-300">About</a>
                    <a href="#" className="text-gray-600 hover:text-blue-500 transition duration-300">Contact</a>
                </div>

                {/* Mobile Menu Button */}
                <div className="md:hidden">
                    <button onClick={toggleMenu} className="text-gray-600 hover:text-blue-500 transition duration-300 focus:outline-none">
                        {isOpen ? (
                            <XMarkIcon className="h-6 w-6" />
                        ) : (
                            <Bars3Icon className="h-6 w-6" />
                        )}
                    </button>
                </div>
            </div>

           {/* Mobile Menu */}
<div className={`md:hidden ${isOpen ? 'block' : 'hidden'} mt-4`}> 
  <a href="#" className="block py-2 px-4 text-gray-800 hover:bg-gray-200 transition duration-300">Home</a>
  <a href="#" className="block py-2 px-4 text-gray-800 hover:bg-gray-200 transition duration-300">Services</a>
  <a href="#" className="block py-2 px-4 text-gray-800 hover:bg-gray-200 transition duration-300">About</a>
  <a href="#" className="block py-2 px-4 text-gray-800 hover:bg-gray-200 transition duration-300">Contact</a>
</div>
        </nav>
    );
};

export default Navbar;