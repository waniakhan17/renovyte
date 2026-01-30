import React from 'react'
import { Star } from "lucide-react";
import StarRating from '@/components/starRating';

const About = () => {
    return (
        <>
            <section className=" min-h-screen px-10 py-16 bg-[#fdfee8]">
                <div className="flex flex-col md:flex-row justify-evenly items-center w-full gap-10 ">

                    <div className="content space-y-9 md:w-1/2">
                        <h2 className="text-xl font-bold uppercase tracking-wider">
                            About us
                        </h2>

                        <p className="text-3xl font-thin">
                            We Build For People

                        </p>

                        <p className="text-md text-gray-700 leading-relaxed">
                            At Renovyte, we are dedicated to transforming houses into dream homes. With years of experience in home renovations, we specialize in kitchen and bathroom remodeling, home additions, basement finishing, flooring installation, and exterior renovations. Our approach combines modern design, high-quality materials, and meticulous craftsmanship, ensuring that every project is completed to the highest standards. We believe that every home is unique, which is why we work closely with our clients from the initial consultation to the final walkthrough, understanding their vision and tailoring our solutions to meet their lifestyle and needs. Beyond aesthetics, we focus on functionality, durability, and long-term value, making sure that each renovation not only looks stunning but also enhances daily living. At Renovyte, renovations are more than just construction—they are an investment in your comfort, your style, and your home’s future.
                        </p>
                    </div>

                    <div className="image w-full md:w-1/2">
                        <img
                            src="/assets/images/about/abt1.png"
                            alt="About Renovyte"
                            className="rounded-xl shadow-md  object-cover"
                        />
                    </div>

                </div>
            </section>

            <section className="p-10  bg-[#cfc8a8] md:py-20" >
                <div className="flex flex-col justify-evenly items-center gap-6 md:flex-row">
                    <div className="bg-[#6a6135] text-white font-bold space-y-4 text-center flex flex-col items-center justify-center rounded-xl w-full p-7 md:h-[270px] md:w-[300px]">
                        <h1 className="text-2xl md:text-2xl">OUR SERVICES</h1>
                        <p className='font-thin'>Showcasing our current projects and the wide range of services we offer, from kitchen and bathroom remodeling to full home renovations. Every project reflects quality, precision, and innovative design tailored to our clients’ needs.</p>
                    </div>
                    <div className="bg-[#6a6135] text-white font-bold space-y-4 text-center flex flex-col items-center justify-center rounded-xl w-full p-7 md:h-[270px] md:w-[300px]">
                        <h1 className="text-2xl md:text-2xl">EXPERIENCE</h1>
                        <p className='font-thin'>Years of expertise in transforming homes with a proven track record. Each renovation combines modern design, premium materials, and meticulous craftsmanship to deliver spaces that last and inspire.</p>
                    </div>
                    <div className="bg-[#6a6135] text-white font-bold space-y-4 text-center flex flex-col items-center justify-center rounded-xl w-full  p-7 md:h-[270px] md:w-[300px]">
                        <h1 className="text-2xl md:text-2xl">ACCOUNTABILITY</h1>
                        <p className='font-thin'>We prioritize transparency, reliability, and client satisfaction. From planning to completion, every project is managed with care, ensuring deadlines, budgets, and quality standards are consistently met.</p>
                    </div>
                </div>
            </section>


            <section className="p-10 py-16 bg-black min-h-[95vh] text-white text-center space-y-9" >
                <h1 className='text-xl font-bold uppercase tracking-wider' >testimonials</h1>

                <p className='text-3xl font-thin'>Client Success Stories: Hear What Our Clients Say

                </p>
                <div className="flex flex-col justify-evenly items-center gap-6 md:flex-row">

                    <div className="bg-transparent text-white font-bold space-y-4 text-center flex flex-col items-center justify-evenly rounded-xl w-full  p-7 md:h-[270px] md:w-[300px]">
                        <h1 className="text-2xl md:text-2xl">
                            <StarRating count={5} />
                        </h1>
                        <p className='font-thin'>Renovyte completely transformed our kitchen! From the initial design consultation to the final installation, the team was professional, attentive, and detail-oriented. The result is not just beautiful—it’s highly functional too. Highly recommend!</p>
                        <p>CHRISTOPHER RAMIREZ <br />Arlington, Virginia</p>
                    </div>
                    <div className="bg-transparent text-white font-bold space-y-4 text-center flex flex-col items-center justify-evenly rounded-xl w-full  p-7 md:h-[270px] md:w-[300px]">
                        <h1 className="text-2xl md:text-2xl">
                            <StarRating count={5} />
                        </h1>
                        <p className='font-thin'>We added a new living room and extended our home with Renovyte’s expert help. The project was handled with precision, creativity, and great communication. Our home now feels bigger, brighter, and more modern—thank you, Renovyte!</p>
                        <p>MARCUS THOMPSON <br />Naperville, Illinois</p>
                    </div>
                    <div className="bg-transparent text-white font-bold space-y-4 text-center flex flex-col items-center justify-evenly rounded-xl w-full  p-7 md:h-[270px] md:w-[300px]">
                        <h1 className="text-2xl md:text-2xl">
                            <StarRating count={5} />
                        </h1>
                        <p className='font-thin'>Our bathroom renovation exceeded all expectations. Renovyte delivered on time, stayed within budget, and the craftsmanship is impeccable. The team guided us through every decision, making the process smooth and stress-free.</p>
                        <p>AISHA PATEL <br />Plano, Texas</p>
                    </div>
                </div>
            </section>

             <section className=" min-h-screen px-10 py-16 bg-[#fdfee8]">
                <div className="flex flex-col md:flex-row justify-evenly items-center w-full gap-10 ">

                    <div className="content space-y-9 md:w-1/2">
                        <h2 className="text-xl font-bold uppercase tracking-wider">
                             our mission
                        </h2>

                        <p className="text-md text-gray-700 leading-relaxed">
                           At Renovyte, our mission is to transform every house into a home that reflects the unique vision, lifestyle, and personality of its owners. We are passionate about delivering renovations that seamlessly combine aesthetic appeal with practical functionality, ensuring each space is not only beautiful but also livable and efficient. From initial consultation to project completion, we focus on understanding our clients’ needs, guiding them through every decision, and executing each project with precision, transparency, and accountability. Our team is dedicated to using high-quality materials, innovative design solutions, and meticulous craftsmanship to create spaces that stand the test of time. Whether it’s a kitchen remodel, bathroom upgrade, home addition, basement finishing, or exterior transformation, our goal is to enrich the lives of our clients by creating homes that inspire comfort, joy, and pride. At Renovyte, we don’t just renovate houses—we create environments that enhance everyday living, elevate lifestyles, and leave a lasting impression.
                        </p>
                    </div>

                    <div className="image w-full md:w-1/2">
                        <img
                            src="/assets/images/about/abt2.png"
                            alt="About Renovyte"
                            className="rounded-xl shadow-md  object-cover"
                        />
                    </div>

                </div>
            </section>
        </>
    )
}

export default About