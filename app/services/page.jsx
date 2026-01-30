import React from 'react'

const Services = () => {
    return (
        <>
            <section className="p-10  bg-[#fdfee8] md:px-16">
                <div className="space-y-9">
                    <h1 className="font-bold uppercase tracking-wider">our services</h1>
                    <p className="text-4xl font-thin">We Offer a Range of Services Tailored to Your Needs</p>

                    <div className="flex flex-col md:flex-row gap-6">
                        <div className="bg-[#655e36] rounded-xl space-y-9  p-[50px] text-white">
                            <img src="/assets/images/serv/ser1.png" alt="Service 1" className="rounded-xl border border-white w-[100px] h-[100px]" />
                            <h1 className="font-bold">KITCHEN REMODELING</h1>
                            <p className="text-md font-thin">Transform your kitchen into a functional and stylish space. We combine modern layouts, premium finishes, and smart design to create a kitchen that balances beauty and efficiency.</p>
                        </div>
                        <div className="bg-[#655e36] rounded-xl space-y-9 p-[50px] text-white">
                            <img src="/assets/images/serv/ser2.png" alt="Service 2" className="rounded-xl border border-white w-[100px] h-[100px]" />
                            <h1 className="font-bold">EXTERIOR RENOVATIONS</h1>
                            <p className="text-md font-thin">Enhance your home’s curb appeal with seamless exterior renovations. From facades to patios, we improve aesthetics and functionality while adding lasting value to your property.</p>
                        </div>
                        <div className="bg-[#655e36] rounded-xl space-y-9 p-[50px] text-white">
                            <img src="/assets/images/serv/ser4.png" alt="Service 3" className="rounded-xl border border-white w-[100px] h-[100px]" />
                            <h1 className="font-bold">BASEMENT FINISHING</h1>
                            <p className="text-md font-thin">Convert your basement into a comfortable, functional, and elegant living space. Our team ensures quality finishes, smart layouts, and long-lasting results for any purpose—home theater, gym, or extra rooms.</p>
                        </div>
                    </div>
                    <div className="flex flex-col md:flex-row gap-6">
                        <div className="bg-[#655e36] rounded-xl space-y-9 p-[50px] text-white">
                            <img src="/assets/images/serv/ser5.png" alt="Service 4" className="rounded-xl border border-white w-[100px] h-[100px]" />
                            <h1 className="font-bold">FLOORING INSTALLATION</h1>
                            <p className="text-md font-thin">Upgrade your home with premium flooring solutions. We install hardwood, laminate, and tiles with precision, ensuring durability, style, and a flawless finish.</p>
                        </div>
                        <div className="bg-[#655e36] rounded-xl space-y-9 p-[50px] text-white">
                            <img src="/assets/images/serv/ser6.png" alt="Service 5" className="rounded-xl border border-white w-[100px] h-[100px]" />
                            <h1 className="font-bold">HOME ADDITIONS</h1>
                            <p className="text-md font-thin">Expand your living space seamlessly with home additions tailored to your needs. From extra rooms to full extensions, we deliver designs that blend perfectly with your existing structure.</p>
                        </div>
                        <div className="bg-[#655e36] rounded-xl space-y-9 p-[50px] text-white">
                            <img src="/assets/images/serv/ser3.png" alt="Service 6" className="rounded-xl border border-white w-[100px] h-[100px]" />
                            <h1 className="font-bold">BATHROOM REMODELING</h1>
                            <p className="text-md font-thin">Turn your bathroom into a luxurious, functional retreat. We focus on modern layouts, high-quality materials, and elegant design to create a space that’s both practical and relaxing.</p>
                        </div>
                    </div>

                </div>
            </section>
        </>
    )
}

export default Services