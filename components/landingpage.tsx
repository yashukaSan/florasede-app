"use client";
import flower1 from "@/public/flower-1.webp";
import flower2 from "@/public/flower-2.webp";
import flower3 from "@/public/flower-3.webp";
import flower4 from "@/public/flower-4.webp";
import flower5 from "@/public/flower-5.webp";
import calender from "@/public/calender.png";
import truck from "@/public/truck.png";
import gift from "@/public/gift.png";
import cube from "@/public/cube.png";
import b1 from "@/public/bouquet-1.webp";
import b2 from "@/public/bouquet-2.webp";
import b3 from "@/public/bouquet-3.webp";
import b4 from "@/public/bouquet-4.webp";
import redirectionB from "@/public/redirect-arrow-black.png";
import redirectionW from "@/public/redirect-arrow-white.png";

import Image from "next/image";
import type { StaticImageData } from "next/image";
import { useState } from "react";
import Link from "next/link";

interface featuresType {
  img: StaticImageData;
  content: string;
  alttext: string;
}

interface faqsType {
  ques: string;
  ans: string;
}

type imgNum = "i1" | "i2" | "i3" | "i4" | null;
type sectionType= "all" | "birthday" | "anniversary" | "thankyou" | "justt" | "letterbox"

interface heroImageTypes {
  name: StaticImageData;
  class: string;
}

interface exploreType {
  num: number, 
  head: string, 
  body: string
}

export default function LandingPage() {
  const [currSection, setCurrSection] = useState<sectionType>("all");
  const [hoverImgNum, setHoverImgNum] = useState<imgNum>(null);
  const [isBtnHover, setIsBtnHover] = useState<boolean>(false);

  const sectionRenders = {
    "all": [
      {
        id: "i1",
        src: b1,
        name: "The Love Letter",
        price: "$40.00",
        p1: "for your favourite person",
      },
      {
        id: "i2",
        src: b2,
        name: "The Sunday Garden",
        price: "$36.50",
        p1: "Fresh Picked Feelings",
      },
      {
        id: "i3",
        src: b3,
        name: "The Little Sunshine",
        price: "$27.00",
        p1: "A Little Pick-me Up",
      },
      {
        id: "i4",
        src: b4,
        name: "The Birthday Brights",
        price: "$30.00",
        p1: "Birthday Surprice",
      },
    ],
    "birthday": [
      {
        id: "i3",
        src: b3,
        name: "The Little Sunshine",
        price: "$27.00",
        p1: "A Little Pick-me Up",
      },
      {
        id: "i4",
        src: b4,
        name: "The Birthday Brights",
        price: "$30.00",
        p1: "Birthday Surprice",
      },
    ],
    "anniversary": [
      {
        id: "i1",
        src: b1,
        name: "The Love Letter",
        price: "$40.00",
        p1: "for your favourite person",
      },
      {
        id: "i2",
        src: b2,
        name: "The Sunday Garden",
        price: "$36.50",
        p1: "Fresh Picked Feelings",
      },
    ],
    "thankyou": [
      {
        id: "i2",
        src: b2,
        name: "The Sunday Garden",
        price: "$36.50",
        p1: "Fresh Picked Feelings",
      },
      {
        id: "i3",
        src: b3,
        name: "The Little Sunshine",
        price: "$27.00",
        p1: "A Little Pick-me Up",
      },
    ],
    "justt": [
      {
        id: "i1",
        src: b1,
        name: "The Love Letter",
        price: "$40.00",
        p1: "for your favourite person",
      },
      {
        id: "i2",
        src: b2,
        name: "The Sunday Garden",
        price: "$36.50",
        p1: "Fresh Picked Feelings",
      },
      {
        id: "i3",
        src: b3,
        name: "The Little Sunshine",
        price: "$27.00",
        p1: "A Little Pick-me Up",
      },
      {
        id: "i4",
        src: b4,
        name: "The Birthday Brights",
        price: "$30.00",
        p1: "Birthday Surprice",
      },
    ],
    "letterbox": [
      {
        id: "i3",
        src: b3,
        name: "The Little Sunshine",
        price: "$27.00",
        p1: "A Little Pick-me Up",
      },
      {
        id: "i4",
        src: b4,
        name: "The Birthday Brights",
        price: "$30.00",
        p1: "Birthday Surprice",
      },
    ],
  };

  const buttons = [
    { name: "All Flowers", section: "all" },
    { name: "Birthday", section: "birthday" },
    { name: "Anniversary", section: "anniversary" },
    { name: "Thank You", section: "thankyou" },
    { name: "Just Because", section: "justt" },
    { name: "Letterbox", section: "letterbox" },
  ];

  const faqs: faqsType[] = [
    {
      ques: "Where do you deliver",
      ans: `
        Florasede is designed for flowers gifting nationwide across the India. Enter yuo reciept's 
        to postcode at checkout to see the available delivery options and charges for the address.
      `,
    },
    {
      ques: "What are letterboc flowers?",
      ans: `
      They are carefully packed stems in a slim box, ready for your recipient to arrange 
      at home. Some flowers arrive in bud, so they can enjoy watching their bouquet open.
      Letterbox sizes vary, so a safe-place delivery may sometimes be needed. 
      `,
    },
    {
      ques: "Can I choose the delivery date?",
      ans: `
      You can select a preferred date while creating your gift. Available delivery
      services and final delivery arrangements are confirmed at checkout. A preferred date
      is not a reserved courier slot.
      `,
    },
    {
      ques: "Can I include a card or chocolates?",
      ans: `
      Absolutely. Choose A Little Note or Chocolate Truffles from the add-ons when creating 
      your gift. Any message field configured for your card will be passed securely to checkout.
      `,
    },
    {
      ques: "How do flowers subscription work?",
      ans: `
      Choose Letterbox Joy or Bouquet Club for a seasonal flower delivery each month. Your plan 
      is billed monthly from the day you subscribe. Manage your payment method, change plans or 
      cancel through your account's billing portal.
      `,
    },
    {
      ques: "How do I care for my flowers?",
      ans: `
      Unwrap your stems, trim 2-3 cm from the ends at an angle, and place them in a clean vase 
      with fresh water. Refresh the water regularly and keep the bouquet away from direct sun, 
      radiators and ripening fruit.
      `,
    },
  ];

  const heroImages: heroImageTypes[] = [
    {
      name: flower1,
      class:
        "h-[20vh] relative min-w-[20vh] w-[20vw] object-cover -top-[5vh] left-[27.5vw] rounded-4xl ",
    },
    {
      name: flower2,
      class:
        "h-[20vh] relative min-h-[20vh] min-w-[20vh] w-[15vw] object-cover left-[3vw] -top-[10vh] rounded-4xl ",
    },
    {
      name: flower3,
      class:
        "h-[20vh] relative min-h-[20vh] min-w-[20vh] w-[15vw] object-cover left-[3vw] -top-[2vh] rounded-4xl",
    },
    {
      name: flower4,
      class:
        "h-[20vh] relative min-h-[20vh] min-w-[20vh] w-[15vw] object-cover left-[27.5vw] -top-[7.5vh] rounded-4xl ",
    },
    {
      name: flower5,
      class:
        "h-[20vh] relative min-h-[20vh] min-w-[20vh] w-[15vw] object-cover rounded-4xl -top-[27vh] left-[52.5vw] ",
    },
    {
      name: flower2,
      class:
        "h-[20vh] relative min-h-[20vh] min-w-[20vh] w-[15vw] object-cover left-[75vw] bottom-[62vh] rounded-4xl ",
    },
    {
      name: flower4,
      class:
        "h-[20vh] relative min-h-[20vh] min-w-[20vh] w-[15vw] object-cover left-[75vw] -top-[110vh] rounded-4xl ",
    },
    {
      name: flower3,
      class:
        "h-[20vh] relative min-h-[20vh] min-w-[20vh] w-[15vw] object-cover left-[52.5vw] -top-[145vh] rounded-4xl",
    },
  ];

  const features: featuresType[] = [
    { img: truck, content: "Nationwide Delivery", alttext: "decorative truck" },
    {
      img: cube,
      content: "Little letterbox surprises",
      alttext: "decorative cube",
    },
    {
      img: calender,
      content: "thoughtfully timed gifts",
      alttext: "decorative calender",
    },
    {
      img: gift,
      content: "Make it personal with adds-on",
      alttext: "decorative gift",
    },
  ];

  function handleRendering() {
    return (
        sectionRenders[currSection].map((items, ind) => (
          <div
            key={ind}
            className="object-contain overflow-hidden "
            onMouseEnter={() => setHoverImgNum(items.id as imgNum)}
            onMouseLeave={() => setHoverImgNum(null)}
          >
            <div className="object-contain overflow-hidden duration-600 ">
              <Image
                src={items.src}
                alt="picture"
                loading="eager"
                className={`relative rounded-2xl duration-500 object-cover w-full md:h-96 h-48 overflow-hidden
                ${hoverImgNum === items.id ? "scale-110" : "scale-100"}`}
              />
            </div>
            <div className="grid gap-4">
              <h3 className="grid md:grid-cols-2 justify-between items-center px-3 gap-3 pt-4">
                <span className="md:text-xl text-md font-semibold ">{items.name}</span>
                <span className="md:text-lg text-sm  text-right ">{items.price} </span>
              </h3>
              <p className="px-3 capitalize text-xs md:text-md " >{items.p1}</p>
              <Link href="/" className="underline px-3 flex gap-2 md:text-sm text-xs ">
                MAKE THEIR DAY
                <Image
                  src={redirectionB}
                  alt="redirection"
                  className="md:w-7 md:h-5 w-5 h-4 "
                />
              </Link>
            </div>
          </div>
        ))
    );
  }

  const exploreList: exploreType[] = [
    { num: 1, head: "Good things come in small boxes", body: "Carefully packed letterbox stems, ready to be arranged amd enjoyed. A lovely surprise, even when life's busy" },
    { num: 2, head: "Flowers with a little personality", body: "Cheerful colours, seasonal flowers and hand-tied bouquets. Chosen to feel as special as the persone receiving them." },
    { num: 3, head: "Make it unmistakeably you", body: "Add a little note, something chocolatey and your preferred delivery date. It's the thoughtful details that make a gift." },
  ];

// Main return
  return (
    <>
      <section className="relative overflow-hidden h-[80vh] duration-500 ">
        <section className="z-0 relative ">
          {heroImages.map((item, ind) => (
            <Image
              key={ind}
              src={item.name}
              alt="decorative-image"
              className={`${item.class}`}
            />
          ))}
        </section>
        <section className="w-[45vw] h-[25vh] min-h-85 mx-auto mt-10 relative top-[-142.5vh] z-100 px-20 pt-5 text-center m-auto ">
          <p className="font-bold text-lg md:text-xl xl:text-2xl 2xl:text-3xl">
            GOOD FLOWERS, BETTEr DAYS
          </p>
          <h1 className="font-semibold text-4xl py-4 ">
            A Little Colour. <br />A Lot of Love.
          </h1>
          <hr className="w-[5vw] m-auto py-4" />
          <p className="md:text-black text-white bg-black/40 md:bg-trasparent mb-1 rounded-3xl p-2 text-lg ">
            For the big days, the little wins, and the &quot;just thinking of
            you&quot; days. Send a little happy.
          </p>
          <button className="p-5 uppercase bg-[rgb(245,109,51)] rounded-4xl font-serif ">
            find their flowers
          </button>
          <footer className="2xl:text-lg lg:text-md md:text-sm text-xs text-slate-500 dark:text-pink-700 ">
            <span>letterbox flowers & gift bouquets. Delivered India wide</span>
            <Link href="#explore">More to Explore &darr;</Link>
          </footer>
        </section>
      </section>
      {/* Features section */}
      <section className="grid border-t grid-cols-2 lg:grid-cols-4 border-b lg:pb-10 lg:px-12 gap-y-3 items-center justify-center lg:mb-12 text-sm duration-500 py-6 ">
        {features.map((item, ind) => (
          <div
            key={item.alttext + ind}
            className="flex items-center pl-2 m-auto lg:w-75 justify-start gap-3 "
          >
            <Image
              src={item.img}
              alt={item.alttext}
              width={15}
              height={15}
              className="lg:w-12 lg:h-12 h-6 w-6 "
            />
            <p className="text-xs md:text-sm  ">{item.content}</p>
          </div>
        ))}
      </section>
      {/* explore section */}
      <section
        id="explore"
        className="grid border-b border-[rgb(102,112,107)] duration-500 "
      >
        <header className="flex justify-between pb-4">
          <div className=" grid grid-cols-2 md:pl-5 pl pb-4  ">
            <p className=" md:text-lg text-sm text-head dark-text-[#eeeeee] font-semibold col-span-2 w-[80vw] lg:w-full uppercase py-2 ">
              the happy collection
            </p>
            <h1 className=" md:text-4xl text-lg text-[#fa0a0a] w-100 lg:w-160 ">
              Say it with Flowers
            </h1>
          </div>
          <div className=" flex items-center pl-5 text-xs md:text-lg md:gap-5 gap-1 min-w-100 justify-start mr-2">
            <Link
              href="/shop"
              className="flex border-b items-center pl-5 text-xs md:text-lg md:gap-5 gap-1 md:w-fit min- justify-start mr-2"
            >
              Explore Flowers
              <Image
                src={redirectionB}
                alt="redirection-arrow"
                className="w-5 h-5 hover:underline "
              />
            </Link>
          </div>
        </header>
        <section className="grid grid-cols-2 gap-4 overflow-hidden ">
          <div className="grid lg:grid-cols-6 gap-2 px-5 pt-2 grid-cols-3 col-span-2 justify-around ">
            {buttons.map((butt, ind) => (
              <button
                name={butt.section!}
                key={butt.name! + ind}
                id={butt.section!}
                className={`lg:py-4 lg:px-5 text-xs md:text-md border-2 border-black rounded-full py-4
                  hover:scale-105 hover:text-white  hover:shadow-lg 
                  ${
                    currSection === butt.section
                      ? "bg-pink-400 hover:bg-pink-500 text-[#f9fff4] shadow-[#ff6600] hover:text-white "
                      : "bg-transport text-black hover:bg-purple-500 shadow-red-500"
                  }
                   `}
                onClick={() => setCurrSection(butt.section as sectionType)}
              >
                {butt.name}
              </button>
            ))}
          </div>

          <section className="grid grid-cols-2 border w-screen gap-8 px-3 py-5 justify-between  ">
            {handleRendering()}
          </section>
        </section>
      </section>
      {/* advantages */}
      <section className="border-b grid grid-cols-2 md:gap-12.5 gap-1 px-10 py-21.25 justify-center items-center ">
        <section className=" md:px-12 border-yellow-600 px-2 h-[80%] ">
          <p className="uppercase mb-3 font-manrope md:text-[11px] text-[8px] text-[rgb(103,112,107)] ">
            the bloomy way
          </p>
          <h2 className="font-bold 2xl:text-2xl lg:text-[34px] md:text-[28px] text-md text-[rgb(29,37,35)] ">
            Small gestures.
            <br />
            Beautifully delivered.
          </h2>
          <Image
            src={flower1}
            alt="flower-image"
            className="md:w-140 w-70 m-auto object-fit md:h-70 h-40 rounded-2xl"
          />
        </section>
        <section className="grid h-[80%] w-full ">
          <p className="font-manrope text-[rgb(102,112,107)] md:text-[16px] text-[8px] mb-2 ">
            We belieave you don&apos;t need a big reason to send flowers. A
            birthday, an anniversary, a thank-you or simply a Tuesday. Florasede
            makes those thoughtful little moments easy, with beatiful steams and
            a poersonal touch.
          </p>
          <div className="grid font-manrope ">
            {exploreList.map((item, ind) => (
              <div
                key={ind}
                className="flex justify-between items-start gap-10 border-t"
              >
                <p className="text-[#b43e34] text-sm py-6 ">0{item.num}</p>
                <div className=" py-6 ">
                  <h3 className="text-[#1d2523] font-outfit mb-2 text-[15px] ">
                    {item.head}
                  </h3>
                  <p className="text-[#66706b] text-[12px]">{item.body}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </section>
      {/* special section */}
      <section className="border-b border-3 flex py-17.5 px-10 gap-10 w-full bg-[#a8e6cf]  ">
        <Image
          src={flower3}
          alt="flower image"
          className="h-97.5 w-[50%] rounded-lg "
        />
        <section className="grid w-[50%] ">
          <p className="uppercase text-body max-w-100 text-[14px] font-manrope mb-7 font-bold tracking-[3.08px] ">
            happines, on repeat
          </p>
          <h2 className="text-[40px] text-head mt-5 font-outfit leading-[42.4px] tracking-[-1.6px] ">
            Make Flowers <br />a regular thing.
          </h2>
          <p className="text-[14px] text-[rgb(29,37,35)] leading-[26.6px] mb-7 ">
            A fresh bunch. A new favourite. A little reson to smile every month.
            Our seasonal flower subscriptions bring the good stuff to your
            doorstep.
          </p>
          <Link href="/shop" className="flex gap-3 ">
            <button
              onMouseEnter={() => setIsBtnHover(true)}
              onMouseLeave={() => setIsBtnHover(false)}
              className={`
            text-[12px] flex flex-wrap gap-2.25 border font-semibold font-manrope text-head justify-center rounded-full hover:cursor-pointer w-[30vw] py-3.75 px-6.5 
            hover:bg-[rgb(30,40,35)] duration-400 hover:text-white
            `}
            >
              Meet the flower club
              <Image
                src={isBtnHover ? redirectionW : redirectionB}
                alt="redirection"
                className="w-5 h-5"
              />
            </button>
          </Link>
          <p className="color-head max-w-100 mb-7 ">
            Monthly deliveries. Manage it all in your account
          </p>
        </section>
      </section>

      {/* lower login section */}
      <section className="border-b border-3 bg-[rgb(219,225,222)] grid h-[75vh] max-h-100 py-22.5 px-10">
        <section className="mb-8.5 ">
          <p className="text-body md:text-[11px] text-sm uppercase font-manrope mb-4 ">
            little notes. Lovely people
          </p>
          <h2 className="md:text-4xl txt-lg font-medium font-outfit ">
            Happiness looks good on you.
          </h2>
        </section>
        <section className="py-8 flex justify-between w-full gap-0 items-center leading-4.5 border-t-[0.2px] ">
          <p className="w-[75%] text-body md:text-[14px] text-sm font-manrope m-0 leading-[25.2px] ">
            We&apos;re just putting down roots. Be one of the first to send a
            little happy &#8213; and tel us how it went. Real people, real
            reviews, no made-up stars.
          </p>
          <Link
            href="/login"
            className=" flex group flex-col items-end w-fit font-manrope text-xs md:text-[12px] "
          >
            <div className="flex items-center gap-1 pb-1 border-b border-body group-hover:border-head transition-colors ">
              <span className="text-body group-hover:text-head transition-colors ">
                Sign in to leave a review
              </span>
              <Image
                src={redirectionB}
                alt="redicrection arrow"
                className="w-5 h-5 object-contain "
              />
            </div>
          </Link>
        </section>
      </section>
      {/* FAQs section */}
      <section className="border-b py-17.5 leading-4.5 flex justify-around ">
        <div className="grid grid-cols-3 font-monrope gap-20 md:px-20 px-5 text-head ">
          <section className="flex flex-col col-span-1 leading-4.5 ">
            <p className=" mb-3.75 text-body md:text-[11px] text-[8px] font-bold font-manrope tracking-[2.42px] uppercase leading-[16.5px] ">
              A few little answers
            </p>
            <h3 className="tracking-[-1.170px] leading-[36.1309px] lg:text-[32px] md:text-[24px] text-[16px] font-bold text-head ">
              Good to know
            </h3>
            <p className="md:text-[10.5px] text-[8px] leading-[17.0625px] text-body ">
              Need a hand? Say hello at
              <br />
              <a
                href="mailto:hello@florasede.co.in"
                className="underline hover:mouse-cursor "
              >
                hello@florasede.co.in
              </a>
            </p>
          </section>
          <section className=" col-span-2 ">
            {faqs.map((item, ind) => (
              <details
                key={ind}
                className="group border lg:w-[80%] border-gray-200"
              >
                <summary className="flex text-[12px] md:text-[16px] justify-between items-center cursor-pointer list-none p-4 font-manrope text-head font-medium select-none">
                  <span>{item.ques}</span>
                  <div className="relative h-5 w-5 flex items-center justify-center">
                    <span className="absolute h-0.5 w-4 bg-body transition-transform duration-300 group-open:rotate-90 group-open:opacity-0" />
                    <span className="absolute h-0.5 w-4 bg-body transition-transform duration-300 rotate-0 group-open:rotate-180" />
                    <span className="absolute h-4 w-0.5 bg-body transition-transform duration-300 group-open:rotate-90 group-open:opacity-0" />
                  </div>
                </summary>
                <div className="px-4 pb-4 font-manrope text-body text-sm leading-relaxed">
                  <p>{item.ans}</p>
                </div>
              </details>
            ))}
          </section>
        </div>
      </section>
    </>
  );
}
