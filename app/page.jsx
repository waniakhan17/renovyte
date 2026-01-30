import Slider from "@/components/slider";
import { ArrowDownRight} from "lucide-react";

export default function Home() {
  return (
    <>
      <main>
        {/* banner */}
        <section className="banner p-10 flex flex-col  relative h-[90vh] overflow-hidden">
          <video src="../assets/videoos/file.mp4" className="bg-video" autoPlay muted loop playsInline></video>
          <div className="relative z-10 text-white flex flex-col space-y-5 my-auto p-4">
            <h1 className="text-5xl font-bold md:text-7xl">Transforming Spaces, <br />Enhancing Homes</h1>
            <p className="text-2xl">Experienced & Reliable Remodelers since 1968</p>
            <button className="group bg-white text-black font-semibold px-6 py-3 rounded-xl w-52 shadow-md hover:bg-black hover:text-white transition duration-300 flex items-center justify-center gap-2">
              GET A QUOTE

              <ArrowDownRight
                size={18}
                className="rotate-0 transition-transform duration-500 group-hover:rotate-[316deg]"
              />
            </button>
          </div>
        </section>

        {/* about us */}
        <section className=" min-h-screen px-10 py-16 bg-[#fdfee8]">
          <div className="flex flex-col md:flex-row justify-evenly items-center w-full gap-10 ">

            <div className="content space-y-4 md:w-1/2">
              <h2 className="text-xl font-bold uppercase tracking-wider">
                About our company
              </h2>

              <p className="text-3xl font-thin">
                We provide professional solutions to deliver safe & efficient projects
              </p>

              <p className="text-md text-gray-700 leading-relaxed">
                Renovyte is a trusted remodeling company focused on delivering high-quality
                renovation solutions with precision and care. Our experienced team ensures
                every project is completed safely, efficiently, and to the highest standards.
              </p>

              <button className="group text-white bg-black font-semibold px-6 py-3 rounded-xl w-52 shadow-md hover:bg-[#8f8348] hover:text-white transition duration-300 uppercase tracking-wide flex items-center justify-center gap-2">
               <a href="/about"> Read more</a>
                <ArrowDownRight
                size={18}
                className="rotate-0 transition-transform duration-500 group-hover:rotate-[316deg]"
              />
              </button>
            </div>

            <div className="image w-full md:w-1/2">
              <img
                src="/assets/images/about.png"
                alt="About Renovyte"
                className="rounded-xl shadow-md  object-cover"
              />
            </div>

          </div>
        </section>


        {/* us in numbers */}
        <section className="p-10 py-16 bg-[#cfc8a8] space-y-7" >
          <h1 className=" font-bold uppercase tracking-wider md:ml-[80px]">us in numbers</h1>
          <div className="flex flex-col justify-evenly items-center space-y-5 md:flex-row">
            <div className="bg-[#524e3c] text-white font-bold  text-center flex flex-col items-center justify-center rounded-xl w-full p-3 md:h-[250px] md:w-[280px]">
              <h1 className="text-7xl md:text-6xl">48</h1>
              <p>Current Projects</p>
            </div>
            <div className="bg-[#524e3c] text-white font-bold  text-center flex flex-col items-center justify-center rounded-xl w-full p-3 md:h-[250px] md:w-[280px]">
              <h1 className="text-7xl md:text-6xl">282</h1>
              <p>Homes Renovated</p>
            </div>
            <div className="bg-[#524e3c] text-white font-bold  text-center flex flex-col items-center justify-center rounded-xl w-full p-3 md:h-[250px] md:w-[280px]">
              <h1 className="text-7xl md:text-6xl">35</h1>
              <p>Valued Partners</p>
            </div>
          </div>
        </section>

        {/* featured-models */}
        <section className="p-10 px-16">
          <div className="space-y-7">
            <h1 className="font-bold uppercase tracking-wider">featured remodels</h1>
            <h2 className="text-6xl font-thin">We Create Spaces You’ll Love</h2>
            <button className="group text-white bg-black font-semibold px-6 py-3 rounded-xl w-52 shadow-md hover:bg-[#8f8348] hover:text-white transition duration-300 uppercase tracking-wide flex items-center justify-center gap-2">
              <a href="/projects">All Projects</a>
              <ArrowDownRight
                size={18}
                className="rotate-0 transition-transform duration-500 group-hover:rotate-[316deg]"
              />
            </button>
          </div>
          <div className="mt-7">
            <Slider />
          </div>

        </section>

{/* services */}
        <section className="p-10  bg-[#fdfee8] md:px-16">
          <div className="space-y-7">
            <h1 className="font-bold uppercase tracking-wider">our services</h1>
            <p className="text-3xl font-thin">We Offer a Range of Services Tailored to Your Needs</p>

            <div className="flex flex-col md:flex-row gap-6">
              <div className="bg-[#655e36] rounded-xl space-y-9 p-8 text-white">
                <img src="/assets/images/serv/ser1.png" alt="Service 1" className="rounded-xl border border-white w-[100px] h-[100px]" />
                <h1 className="font-bold">KITCHEN REMODELING</h1>
                <p className="text-md font-thin">Transform your kitchen into a functional and stylish space designed around your lifestyle. From modern layouts to premium finishes, we deliver kitchens that balance beauty, comfort, and efficiency.</p>
              </div>
              <div className="bg-[#655e36] rounded-xl space-y-9 p-8 text-white">
                <img src="/assets/images/serv/ser2.png" alt="Service 1" className="rounded-xl border border-white w-[100px] h-[100px]" />
                <h1 className="font-bold">HOME ADDITIONS</h1>
                <p className="text-md font-thin">Expand your living space with seamless home additions that blend perfectly with your existing structure. Whether it’s an extra room or a full extension, we build with precision and long-term value in mind.</p>
              </div>
              <div className="bg-[#655e36] rounded-xl space-y-9 p-8 text-white">
                <img src="/assets/images/serv/ser3.png" alt="Service 1" className="rounded-xl border border-white w-[100px] h-[100px]" />
                <h1 className="font-bold">BATHROOM REMODELING</h1>
                <p className="text-md font-thin">Upgrade your bathroom into a refined, relaxing retreat. We combine smart layouts, quality materials, and elegant design to create bathrooms that feel both luxurious and practical.</p>
              </div>
            </div>
            <button className="group text-white bg-black font-semibold px-6 py-3 rounded-xl w-52 shadow-md hover:bg-[#8f8348] hover:text-white transition duration-300 uppercase tracking-wide flex justify-center items-center gap-2">
              <a href="/services">All Services</a>
              <ArrowDownRight
                size={18}
                className="rotate-0 transition-transform duration-500 group-hover:rotate-[316deg]"
              />
            </button>
          </div>
        </section>
      </main>
    </>
  );
}
