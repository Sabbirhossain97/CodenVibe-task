import { FaInstagram } from "react-icons/fa";
import { MdHomeFilled } from "react-icons/md";
import { CiSearch } from "react-icons/ci";
import { MdOutlineExplore } from "react-icons/md";
import { AiFillPlaySquare } from "react-icons/ai";
import { FiSend } from "react-icons/fi";
import { FaRegHeart } from "react-icons/fa";
import { FaPlus } from "react-icons/fa";
import { FaUser } from "react-icons/fa";
import { IoMenu } from "react-icons/io5";
import { VscExtensions } from "react-icons/vsc";
import { FaRegComment } from "react-icons/fa";
import { SlOptions } from "react-icons/sl";
import { FaRegBookmark } from "react-icons/fa";

function Reels() {
    return (
        <div className='relative h-screen mx-auto max-w-4xl flex'>
            <div className='w-16 border-r border-zinc-800 hidden md:flex fixed py-10 flex-col justify-between items-center min-h-full'>
                <div>
                    <ul className='space-y-6'>
                        <li><FaInstagram className='h-6 w-6' /></li>
                        <li><MdHomeFilled className='h-6 w-6 mt-16' /></li>
                        <li><CiSearch className='h-6 w-6' /></li>
                        <li><MdOutlineExplore className='h-6 w-6' /></li>
                        <li><AiFillPlaySquare className='h-6 w-6' /></li>
                        <li><FiSend className='h-6 w-6' /></li>
                        <li><FaRegHeart className='h-6 w-6' /></li>
                        <li><FaPlus className='h-6 w-6' /></li>
                        <li><FaUser className='h-6 w-6' /></li>
                    </ul>
                </div>
                <div>
                    <ul className='space-y-4'>
                        <li><IoMenu className='h-6 w-6' /></li>
                        <li><VscExtensions className='h-6 w-6' /></li>
                    </ul>
                </div>
            </div>
            <div className='w-full z-20 pt-6 h-12 bg-black border-t border-zinc-800 flex items-center md:hidden fixed bottom-0'>
                <ul className='flex px-10 sm:px-20 w-full justify-between space-y-6'>
                    <li><MdHomeFilled className='h-6 w-6' /></li>
                    <li><MdOutlineExplore className='h-6 w-6' /></li>
                    <li><AiFillPlaySquare className='h-6 w-6' /></li>
                    <li><FaPlus className='h-6 w-6' /></li>
                    <li><FiSend className='h-6 w-6' /></li>
                    <li><FaUser className='h-6 w-6' /></li>
                </ul>
            </div>
            <div className='flex-1 px-10'>
                <div className='max-w-2xl space-y-8 mx-auto py-10 min-h-full'>
                    {[1, 2, 3, 4, 5, 6].map((_, index) => (
                        <div key={index} className='h-auto relative'>
                            <div className='flex gap-2'>
                                <iframe className="aspect-[12/16] w-11/12" src="https://www.youtube.com/embed/dQw4w9WgXcQ?controls=0"></iframe>
                                <div className='flex flex-col gap-6 justify-end'>
                                    <div className='flex gap-1 flex-col items-center'>
                                        <FaRegHeart className='h-5 w-5' />
                                        <p className='text-sm'>3M</p>
                                    </div>
                                    <div className='flex gap-1 flex-col items-center justify-end'>
                                        <FaRegComment className='h-5 w-5' />
                                        <p className='text-sm'>15.1k</p>
                                    </div>
                                    <div className='flex gap-1 flex-col items-center justify-end'>
                                        <FiSend className='h-5 w-5' />
                                    </div>
                                    <div className='flex gap-1 flex-col items-center justify-end'>
                                        <FaRegBookmark className='h-5 w-5' />
                                    </div>
                                    <div className='flex gap-1 flex-col items-center justify-end'>
                                        <SlOptions className='h-5 w-5' />
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default Reels