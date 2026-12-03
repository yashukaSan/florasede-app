"use client";

import { useState, useRef } from "react";
import { Country, State, City } from 'country-state-city';
import Link from 'next/link';

const length = 6;

export default function Page() {
  const [nextPage, setNextPage] = useState<boolean>(false);
  const [username, setUsername] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [ countryCode, setCountryCode ] = useState<string>("IN");
  const [ stateCode, setStateCode ] = useState<string>('');
  const [ cityCode, setCityCode ] = useState<string>('');
  const [ pincode, setPincode ] = useState<string>('');
  const [ accType, setAccType] = useState<"buyer" | "seller">("buyer");
  const [ alertMsg, setAlertMsg ] = useState<boolean>(false);

  const countries = Country.getAllCountries();
  const states = countryCode? State.getStatesOfCountry(countryCode) : [];
  const cities = countryCode && stateCode ? City.getCitiesOfState(countryCode, stateCode): [];

  const [otp, setOtp] = useState<string[]>(Array(length).fill(""));
  const ipRefs = useRef<(HTMLInputElement | null)[]>([]);

  function onComplete(checkOtp: string) {
    return checkOtp;
  }

  function handleCountryChange(code:string){
    setCountryCode(code);
    setStateCode('');
    setCityCode('');
  }
  
  function handleStateChange(code: string) {
    setStateCode(code);
    setCityCode("");
  }

  const setInputRef = (ind:number) => (el:HTMLInputElement | null):void =>{ ipRefs.current[ind] = el};

  const handleChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;

    const newOtp = [...otp];

    newOtp[index] = value.slice(-1);
    setOtp(newOtp);

    if (value && index < length - 1) {
      ipRefs.current[index + 1]?.focus();
    }

    const combinedOtp = newOtp.join("");
    if (combinedOtp.length === length) onComplete(combinedOtp);
  };

  const handleKeyDown = (
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>,
  ) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      ipRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pastedData = e.clipboardData
      .getData("text")
      .replace(/^D/gi, "")
      .slice(0, length);

    if (!pastedData) return;
    const newOtp = Array(length).fill("");
    pastedData
      .split("")
      .forEach((char: string, ind: number) => (newOtp[ind] = char));
    setOtp(newOtp);

    const nextIndex = Math.min(pastedData.length, length - 1);
    ipRefs.current[nextIndex]?.focus();

    if (pastedData.length === length) {
      onComplete(pastedData);
    }
  };
  function handleAccChange(val: string){
    if(val==='buyer' || val==='seller') {setAccType(val);}
    return;
  }

  function handleNextPage(){
    if(username==="" || email==="" || stateCode === '' || pincode==='' || cityCode===''){
      setAlertMsg(true);
      setTimeout(()=>{setAlertMsg(false)},3000);
      console.log("username: ",username, "\nemail:", email,"\nstate:", stateCode, "\nCountry: ", countryCode, "\nCity: ", cityCode, "\n pincode: ", pincode )

      return;
    }
    console.log('clicked')
    setNextPage(true);
  }

  return (
    <section className="bg-linear-to-tr h-[80vh] min-h-250 py-[10vh] via-[#5f57e7] to-[#f8fafc] from-[#2f172a] ">
      {alertMsg && (
        <section className="fixed m-auto border w-[50%] mx-[25vw] text-center py-18 text-2xl text-white font-bold bg-linear-to-tr from-orange-400 to-orange-400 via-[#ff1616] rounded-4xl my-[2vh] ">
          <p className=" " >Please fill all the required fields</p>
        </section>
      )}
      <h1 className="text-center text-xl lg:text-3xl py-4 font-semibold text-yellow-300 ">Register Yourself With Us</h1>
      {!nextPage && (
        <form className=" grid items-center grid-cols-2 justify-center text-center border-3 rounded-xl w-[85vw] m-auto h-[60%] bg-linear-to-tr from-[#f8fafc] to-[#2f172a] via-[#5f57e7] py-[10%] min-h-200 shadow-2xl shadow-white ">
          <label
            htmlFor="name"
            className=" text-white font-semibold lg:text-lg "
          >
            Name:
          </label>
          <input
            disabled={alertMsg ? true : false}
            required
            type="text"
            name="username"
            className=" text-white font-semibold border text-center rounded-xl w-[60%] "
            placeholder="e.g., Paul"
            onChange={(e) => setUsername(e.target.value)}
          />

          <label
            htmlFor="email"
            className=" text-white font-semibold lg:text-lg "
          >
            Email:
          </label>
          <input
            disabled={alertMsg ? true : false}
            required
            type="email"
            name="email"
            className=" text-white font-semibold border text-center rounded-xl w-[60%] "
            placeholder="e.g., user@email.com"
            onChange={(e) => setEmail(e.target.value)}
          />

          <label
            htmlFor="password"
            className=" text-white font-semibold lg:text-lg "
          >
            Password:
          </label>
          <input
            disabled={alertMsg ? true : false}
            required
            type="password"
            name="password"
            className=" text-white font-semibold border text-center rounded-xl w-[60%] "
            placeholder="e.g., 12345678"
          />

          <label
            htmlFor="confirmPassword"
            className=" text-white font-semibold lg:text-lg "
          >
            Confirm Password:
          </label>
          <input
            disabled={alertMsg ? true : false}
            required
            type="password"
            name="confirmPassword"
            className=" text-white font-semibold border text-center rounded-xl w-[60%] "
            placeholder="e.g., 12345678"
          />

          <label htmlFor="accType" className=" text-white font-semibold lg:text-lg ">
            Account Type:
          </label>
          <select
            disabled={alertMsg ? true : false}
            required
            value={accType}
            name="acctype"
            onChange={(e) => handleAccChange(e.target.value)}
            className=" text-white font-semibold border text-center rounded-xl w-[60%] "
          >
            <option className="text-black" value="buyer">
              Client
            </option>
            <option className="text-black" value="seller">
              Business
            </option>
          </select>

          <label
            htmlFor="country"
            className=" text-white font-semibold lg:text-lg "
          >
            Country:
          </label>
          <select
            disabled={alertMsg ? true : false}
            value={countryCode}
            required
            name="country"
            className=" text-white font-semibold border text-center rounded-xl w-[60%] "
            onChange={(e) => handleCountryChange(e.target.value)}
          >
            {countries.map((c) => (
              <option key={c.isoCode} value={c.isoCode} className="text-black">
                {c.name}
              </option>
            ))}
          </select>

          <label
            htmlFor="state"
            className=" text-white font-semibold lg:text-lg "
          >
            State:
          </label>
          <select
            disabled={alertMsg ? true : false}
            value={stateCode}
            name="state"
            required
            className=" text-white font-semibold border text-center rounded-xl scroll-smooth scrollbar-thumb-red-400 w-[60%] "
            onChange={(e) => handleStateChange(e.target.value)}
          >
            {states.map((c) => (
              <option
                key={c.isoCode}
                value={c.isoCode}
                className="text-black scroll-smooth scrollbar-thumb-red-400 "
              >
                {c.name}
              </option>
            ))}
          </select>

          <label htmlFor="cities" className=" text-white font-semibold lg:text-lg ">
            City:
          </label>
          <select
            value={cityCode}
            name="cities"
            className=" text-white font-semibold border text-center rounded-xl w-[60%] scrollbar-gutter-auto scrollbar-thumb-black "
            required={cities.length > 0}
            onChange={(e)=>setCityCode(e.target.value)}
            disabled={!cities.length || alertMsg ? true : false}
          >
            {cities.map((ct) => (
              <option key={ct.name} value={ct.name} className="text-black">
                {ct.name}
              </option>
            ))}
          </select>

          <label htmlFor="street" className=" text-white font-semibold lg:text-lg ">
            Street:
          </label>
          <input
            disabled={alertMsg ? true : false}
            type="text"
            name="street"
            className=" text-white font-semibold border text-center rounded-xl w-[60%] "
            placeholder=""
          />

          <label htmlFor="pincode" className=" text-white font-semibold lg:text-lg ">
            Pincode:
          </label>
          <input
            disabled={alertMsg ? true : false}
            type="text"
            name="pincode"
            value={pincode}
            onChange={(e) => setPincode(e.target.value)}
            placeholder={
              countryCode === "IN" ? "e.g. 284001" : "Enter postal code"
            }
            maxLength={10}
            required
            className=" text-white font-semibold border text-center rounded-xl w-[60%] "
          />

          <button
            disabled={alertMsg ? true : false}
            onClick={(e) => {
              e.preventDefault();
              handleNextPage();
            }}
            className={`col-span-2 text-[#082058] border-2 text-xl font-bold text-center rounded-4xl w-[60%] ml-[20%] hover:bg-gray-300 hover:text-[#5f57e7] ${alertMsg ? "cursor-not-allowed" : "cursor-pointer"} `}
          >
            Submit
          </button>
          <Link href="/login" className="col-span-2 text-[#e0e0e0] hover:text-white hover:underline font-bold mt-5 " >
          Already Reguistered?
          </Link>
        </form>
      )}

{/* REQUIRED FEILD MISSING POPUP */}
      {nextPage && !(email || username) && (
        <div className="bg-linear-to-tr from-[#f8fafc] to-[#2f172a] via-[#5f57e7] py-[10vh] grid gap-2 ">
          <h1 className="">Please enter required fields</h1>
          <button
            onClick={(e) => {
              e.preventDefault();
              setNextPage(false);
            }}
          >
            Go Back
          </button>
        </div>
      )}
{/* OTP CHECKING */}
      {nextPage && email && username && (
        <form className=" flex flex-col justify-center gap-3 items-center min-h-50 h-[50vh] py-[15vh] bg-linear-to-tl from-red-400 to-blue-500 via-violet-500 text-center text-lg font-bold rounded-xl border border-[#ccc] ">
          <h2>Hey, {username}</h2>
          <h4>Check your email: {email}</h4>
          <div className=" flex  justify-center gap-x-1" >
            {otp.map((digit, ind) => (
              <input
                key={ind}
                ref={setInputRef(ind)}
                type="text"
                inputMode="numeric"
                autoComplete="one-time-code"
                maxLength={1}
                value={digit}
                onChange={(e) => handleChange(ind, e.target.value)}
                onKeyDown={(e) => handleKeyDown(ind, e)}
                onPaste={handlePaste}
                className="w-11.25 h-12.5 text-center text-lg font-bold rounded-xl border border-[#ccc] bg-black text-white "
              />
            ))}
          </div>
          <Link href="/dashboard" >
            <button className="w-[25vw] h-12.5 text-center text-lg font-bold rounded-xl border border-[#ccc] bg-violet-500 text-white ">
              Confirm Code
            </button>
          </Link>
        </form>
      )}
    </section>
  );
}
