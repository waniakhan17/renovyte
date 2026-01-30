import React from 'react'

const Projects = () => {
    return (
        <>
            <section className="p-10  bg-[#fdfee8] md:px-16">
                <div className="space-y-10">
                    <h1 className="font-bold uppercase tracking-wider">our projects</h1>
                    <p className="text-4xl font-thin">We Build Projects That Last</p>

                    <div className="grid grid-cols-1 w-full md:grid-cols-2 gap-[40px] ">
                        <div className="space-y-2">
                            <div className="rounded-xl overflow-hidden md:w-[530px] md:h-[400px]">
                                <img
                                    src="/assets/images/projects/proj1.png"
                                    alt="Project1"
                                    className="rounded-xl w-full h-full object-cover transition-transform duration-300 ease-in hover:scale-105"
                                />
                            </div>
                            <p className="font-bold text-md">Modernist Kitchen Remodeling</p>
                        </div>

                        <div className="space-y-2">
                            <div className="rounded-xl overflow-hidden md:w-[530px] md:h-[400px]">
                                <img
                                    src="/assets/images/projects/proj2.png"
                                    alt="Project2"
                                    className="rounded-xl w-full h-full object-cover transition-transform duration-300 ease-in hover:scale-105"
                                />
                            </div>
                            <p className="font-bold text-md">House entrance renovation</p>
                        </div>


                        <div className="space-y-2">
                            <div className="rounded-xl overflow-hidden md:w-[530px] md:h-[400px]">
                                <img
                                    src="/assets/images/projects/proj3.png"
                                    alt="Project3"
                                    className="rounded-xl w-full h-full object-cover transition-transform duration-300 ease-in hover:scale-105"
                                />
                            </div>
                            <p className="font-bold text-md">Vintage Restoration</p>
                        </div>

                        <div className="space-y-2">
                            <div className="rounded-xl overflow-hidden md:w-[530px] md:h-[400px]">
                                <img
                                    src="/assets/images/projects/proj4.png"
                                    alt="Project4"
                                    className="rounded-xl w-full h-full object-cover transition-transform duration-300 ease-in hover:scale-105"
                                />
                            </div>
                            <p className="font-bold text-md">Energy-Efficient Upgrades</p>
                        </div>

                        <div className="space-y-2">
                            <div className="rounded-xl overflow-hidden md:w-[530px] md:h-[400px]">
                                <img
                                    src="/assets/images/projects/proj5.png"
                                    alt="Project5"
                                    className="rounded-xl w-full h-full object-cover transition-transform duration-300 ease-in hover:scale-105"
                                />
                            </div>
                            <p className="font-bold text-md">Interior Design Refresh</p>
                        </div>
                        <div className="space-y-2">
                            <div className="rounded-xl overflow-hidden md:w-[530px] md:h-[400px]">
                                <img
                                    src="/assets/images/projects/proj6.png"
                                    alt="Project6"
                                    className="rounded-xl w-full h-full object-cover transition-transform duration-300 ease-in hover:scale-105"
                                />
                            </div>
                            <p className="font-bold text-md">Carpentry & Flooring Solutions</p>
                        </div>

                        <div className="space-y-2">
                            <div className="rounded-xl overflow-hidden md:w-[530px] md:h-[400px]">
                                <img
                                    src="/assets/images/projects/proj7.png"
                                    alt="Project7"
                                    className="rounded-xl w-full h-full object-cover transition-transform duration-300 ease-in hover:scale-105"
                                />
                            </div>
                            <p className="font-bold text-md">Historic Restoration</p>
                        </div>

                        <div className="space-y-2">
                            <div className="rounded-xl overflow-hidden md:w-[530px] md:h-[400px]">
                                <img
                                    src="/assets/images/swiper/img1.png"
                                    alt="Project8"
                                    className="rounded-xl w-full h-full object-cover transition-transform duration-300 ease-in hover:scale-105"
                                />
                            </div>
                            <p className="font-bold text-md">Modern Minimalist Kitchen</p>
                        </div>

                        <div className="space-y-2">
                            <div className="rounded-xl overflow-hidden md:w-[530px] md:h-[400px]">
                                <img
                                    src="/assets/images/swiper/img2.png"
                                    alt="Project9"
                                    className="rounded-xl w-full h-full object-cover transition-transform duration-300 ease-in hover:scale-105"
                                />
                            </div>
                            <p className="font-bold text-md">Urban Oasis</p>
                        </div>
                        <div className="space-y-2">
                            <div className="rounded-xl overflow-hidden md:w-[530px] md:h-[400px]">
                                <img
                                    src="/assets/images/swiper/img3.png"
                                    alt="Project10"
                                    className="rounded-xl w-full h-full object-cover transition-transform duration-300 ease-in hover:scale-105"
                                />
                            </div>
                            <p className="font-bold text-md">Transitional Open-Concept Dining Room</p>
                        </div>

                    </div>

                </div>
            </section>
        </>
    )
}

export default Projects