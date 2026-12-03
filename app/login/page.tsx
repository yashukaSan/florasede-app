
import Link from 'next/link';

export default function Page(){
    return (
      <>
        <section className="h-[80vh] bg-linear-to-b from-black via-[#65107c] to-black min-h-140 py-[15vh] ">
          <p className="text-white text-xl lg:text-3xl text-center " >Your little corner of bloomy</p>
          <h1 className="text-red-300 text-2xl lg:text-4xl text-center mb-10 font-bold ">Welcome Back</h1>
          <form className="text-white grid grid-cols-2 gap-y-5 justify-center border-2 rounded-xl max-w-250 w-[55vw] m-auto p-15 text-left text-xl ">
            <label className=" ">Enter Email:</label>
            <input
              type="text"
              className="text-center rounded-xl text-white border-red-500 border "
              placeholder="e.g., user@domain.com"
            />
            <label>Enter Password:</label>
            <input
              type="text"
              className="text-center rounded-xl border border-red-500 "
              placeholder="e.g., 0123456789 "
            />
            <button className="col-span-2 border-3 rounded-full p-3 max-w-[60%] relative left-[20%] hover:cursor-pointer hover:bg-[#cdcdcd] hover:text-black hover:font-bold ">
              LOGIN
            </button>
            <Link
              href="/recover"
              className=" col-span-2 text-center max-w-[60%] relative left-[20%] text-[#cccccc] hover:underline hover:text-white "
            >
              Forgot Password?
            </Link>
            <Link
              href="/register"
              className=" col-span-2 text-center max-w-[60%] relative left-[20%] text-[#cccccc] hover:underline hover:text-white "
            >
              Not Registered?
            </Link>
          </form>
        </section>
      </>
    );
}