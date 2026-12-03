"use client";

import Link from 'next/link'
import Image from 'next/image';
import logo from '@/public/bouquet100.png'
import user from '@/public/user.png'
import cart from '@/public/cart.png'
import menu from '@/public/menu.png'
import close from '@/public/close.png'
import redirection from '@/public/redirect-arrow-black.png'
import { useState } from 'react';

export default function StaticHeader(){
  const [isOpen, setIsOpen] = useState<boolean>(false)

  function handleAccount(){
    if(typeof window === 'undefined' || localStorage.getItem('isLoggedIn') !== null || !localStorage.getItem('isLoggedIn') !== false) return false;
    
    return true;
  }

  function handleCart(){
    return;
  }
    return (
      <section
        className={` bg-[#efefef] w-screen grid grid-cols-2 gap-[40vw] 2xl:gap-[65vw] overflow-hidden justify-between rounded-xl h-25 ${isOpen ? "overflow-scroll" : "overflow-hidden"}`}
      >
        <h1 className="flex items-center lg:gap-10 gap-5 w-[45vw]">
          <Link href="/">
            <Image
              src={logo}
              height={75}
              width={75}
              alt="bouquet logo"
              className="text-white w-20 h-20 xl:w-30 xl:h-30 ml-5 bg-red-200 rounded-full p-2 "
            />
          </Link>
          <Link
            href="/"
            className="text-black text-lg md:text-xl lg:text-2xl 2xl:text-3xl font-semibold font-serif"
          >
            FLORASEDE
          </Link>
        </h1>
        <div className="flex justify-center lg:gap-10 gap-5 items-center w-[30vw] 2xl:w-[10vw]">
          <Link href={handleAccount() ? "/profile" : "/login"}>
            <Image
              src={user}
              height={45}
              width={45}
              alt="user section"
              className="
               h-12 w-12 border-black object-fill  hover:cursor-pointer hover:scale-125 duration-400"
            />
          </Link>
          <Link href="/cart">
            <Image
              src={cart}
              height={30}
              width={30}
              alt="cart button"
              className=" object-fill h-10 w-10 hover:cursor-pointer hover:scale-125 duration-400"
            />
          </Link>
          <Image
            src={menu}
            height={30}
            width={30}
            alt="menu button"
            className=" object-fill h-12 w-12 hover:cursor-pointer hover:scale-125 duration-400"
            onClick={() => setIsOpen(true)}
          />
        </div>
        {isOpen && (
          <section className="fixed z-200 bg-linear-to-tr from-pink-800 to-red-600 text-white via-purple-600 h-full transparent w-full text-center ">
            <Image
              src={close}
              height={40}
              width={40}
              alt="close button"
              className=" align-center text-center relative left-[92.5vw] pt-3 top-3 duration-400 hover:scale-120 items-center flex rounded-full"
              onClick={() => setIsOpen(false)}
            />
            <h1 className="text-6xl">A little flower-filled Mood</h1>
            <p className="text-4xl">Explore Petals & Stem</p>
            <hr />
            <Link href="/bonquote" className="">
              <div className=" items-center py-5 flex justify-between px-20 text-center hover:bg-red-700/30  hover:text-white ">
                <p className="text-2xl">Bouquets</p>
                <Image
                  src={redirection}
                  height={30}
                  width={30}
                  alt="redirect to Bonquote section"
                  className="hover:scale-125 animation duration-400"
                />
              </div>
            </Link>

            <hr />
            <Link href="/" onClick={() => setIsOpen(false)}>
              <div className=" items-center flex py-5 justify-between px-20 text-center hover:bg-red-700/30  hover:text-white ">
                <p className="text-2xl">Out Atlier</p>
                <Image
                  src={redirection}
                  height={30}
                  width={30}
                  alt="redirect to our arlier section"
                  className="hover:scale-125 animation duration-400"
                />
              </div>
            </Link>

            <hr />
            <Link href="/" onClick={() => setIsOpen(false)}>
              <div className=" items-center flex py-5 justify-between px-20 text-center hover:bg-red-700/30  hover:text-white ">
                <p className="text-2xl">Wedding & Events</p>
                <Image
                  src={redirection}
                  height={30}
                  width={30}
                  alt="redirect to wedding and events section"
                  className="hover:scale-125 animation duration-400"
                />
              </div>
            </Link>

            <hr />
            <Link href="/" onClick={() => setIsOpen(false)}>
              <div className=" items-center flex py-5 justify-between px-20 text-center hover:bg-red-700/30  hover:text-white ">
                <p className="text-2xl">Flower Subscription</p>
                <Image
                  src={redirection}
                  height={30}
                  width={30}
                  alt="redirect to subscription section"
                  className="hover:scale-125 animation duration-400"
                />
              </div>
            </Link>

            <hr />
            <Link href="/login" onClick={() => setIsOpen(false)}>
              <div className=" items-center py-5 flex justify-between px-20 text-center hover:bg-red-700/30  hover:text-white ">
                <p className="text-2xl">Sign in / Create Account</p>
                <Image
                  src={redirection}
                  height={30}
                  width={30}
                  alt="redirect to sign in / sign up section"
                  className="hover:scale-125 animation duration-400"
                />
              </div>
            </Link>
          </section>
        )}
      </section>
    );
}