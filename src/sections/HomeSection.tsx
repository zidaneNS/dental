import { FaTooth } from "react-icons/fa";
import doctorImg from "../assets/images/img-doctor-profile.jpg";
import { useEffect, useRef, useState } from "react";

export default function HomeSection() {
  const ref = useRef<HTMLDivElement | null>(null);
  const [isRendered, setIsRendered] = useState<boolean>(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setIsRendered(true);
    }, { threshold: 0.3 });

    if (ref.current) observer.observe(ref.current);

    return () => {
      if (ref.current) observer.unobserve(ref.current)
    }
  }, []);

  return (
    <div ref={ref} className="flex h-screen flex-col md:flex-row gap-8 px-4 md:px-12 items-center bg-linear-to-b from-sky-200 to-white">
        <div className="flex flex-col gap-y-8 md:gap-y-12 items-center justify-center md:max-w-2/3 relative">
          <div className="w-64 h-64 rounded-full bg-blue-500 opacity-30 blur-2xl right-0 top-1/4 absolute"></div>
          <div className={`z-10 flex items-center gap-x-4 px-4 py-2 rounded-full bg-white w-fit shadow-md ${isRendered ? 'translate-y-0 opacity-100' : '-translate-y-20 opacity-0'} duration-700`}>
            <FaTooth className="text-blue-500 size-6 md:size-8" />
            <p className="text-lg md:text-xl">Award Winning Dentist</p>
          </div>
          <h1 className={`text-3xl md:text-7xl text-center md:text-left font-semibold z-10 ${isRendered ? 'translate-y-0 opacity-100' : '-translate-y-20 opacity-0'} duration-700`}>Journey With Us for Comprehensive Dental Health</h1>
          <p className={`z-10 text-sm md:text-xl text-center md:text-left ${isRendered ? 'translate-y-0 opacity-100' : '-translate-y-20 opacity-0'} duration-700`}>Our team of skilled dentists and dental professionals are dedicated to providing you with comprehensive and personalized dental care.</p>
          <div className={`flex flex-col md:flex-row gap-12 items-center w-full ${isRendered ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'} duration-700`}>
            <button className="bg-blue-500 text-white px-4 py-3 rounded-full w-fit cursor-pointer hover:bg-blue-400 duration-300">Book an Appointment</button>
            <div className="flex gap-x-4 items-center">
              <div className="flex flex-col">
                <p className="text-xl md:text-4xl">10<span className="text-blue-500">+</span></p>
                <p className="text-sm md:text-lg">Dentist Doctors</p>
              </div>
              <div className="flex flex-col">
                <p className="text-xl md:text-4xl">4<span className="text-blue-500">k</span></p>
                <p className="text-sm md:text-lg">Patient Treatments</p>
              </div>
            </div>
          </div>
        </div>
        <div className="flex justify-center items-end h-full w-full z-10">
          <img src={doctorImg} alt="doctor img" className={`${isRendered ? 'md:h-[80vh] h-[40vh] opacity-100' : 'h-0 opacity-0'} aspect-auto rounded-md object-center object-cover duration-1000`}/>
        </div>
      </div>
  )
}