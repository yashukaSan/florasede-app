import logo from '@/public/bouquet100.png';
import Image from 'next/image';
import Link from 'next/link'

export default function StaticFooter(){
    const list1 = [
      "letterbox flowers",
      "Flower Subscription",
      "little exploring",
      "Your Account",
    ];
    const list2 = [
      "Delivery & Flower care",
      "Out Story",
      "Customer Reviews",
      "connect@florasede.co.in",
    ];
    return (
      <section
        id="footer-section"
        className="grid gap-1 mt-5 border-t pt-5 w-screen "
      >
        <section className=" grid grid-cols-2 gap-x-10 gap-y-5 lg:flex lg:justify-between px-12">
          <section className="col-span-2 lg:col-span-1">
            <Link href="/" className="flex items-center mt-4 ">
              <h2 className="md:text-4xl text-xl text-head ">Florasede</h2>
              <Image
                src={logo}
                alt="logo"
                className="w-12 h-12 ml-5 bg-red-200 rounded-full p-0.5  "
              />
            </Link>
            <p className="md:text-lg text-sm text-body ">
              Flowers for the big days. And the everyday.
              <br />
              Thoughtful letterbox flowers and gift bouquets,
              <br />
              deliverd across India
            </p>
          </section>
          <section className="text-head ">
            <h3 className=" font-mono py-2 md:text-lg text-xs w-[120%] font-semibold hover:underline ">
              Little Exploring
            </h3>
            {list1.map((item, ind) => (
              <p
                key={item + ind}
                className="p-1 lg:text-lg text-[8px] md:text-sm lg:w-full md:w-[80%] w-[120%] hover:cursor-pointer hover:text-body "
              >
                {item}
              </p>
            ))}
          </section>
          <section>
            <h3 className=" font-mono py-2 md:text-lg text-xs font-semibold hover:underline  ">
              HERE FOR YOU
            </h3>
            {list2.map((item, ind) => (
              <p
                key={item + ind}
                className="p-1 lg:text-lg md:text-sn text-[8px] lg:w-full md:w-[70%] w-[120%] hover:cursor-pointer hover:text-body "
              >
                {item}
              </p>
            ))}
          </section>
        </section>
        <section className="opacity-20 text-center md:text-6xl md:py-10 font-bold text-[#fff4f1] font-outfit text-lg ">
          FLORASEDE
        </section>
        <section className=" flex justify-around text-gray-400 text-[10px] py-5 border-y ">
          <p> &copy; 2026 FLORASEDE</p>
          <p>CONNECTING PEOPLE</p>
        </section>
      </section>
    );
}