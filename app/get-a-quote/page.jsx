"use client";
import React from 'react'
import { useState } from 'react';

const GetAQuote = () => {
    const [submit, setSubmit] = useState(false);
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        subject: '',
        timeline: '',
        project: ''
    });
    const onSubmit = async (e) => {
        e.preventDefault();
        setSubmit(true);
        try {
            const res = await fetch('/api/quote/new', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },

                body: JSON.stringify({
                    firstName: formData.firstName,
                    lastName: formData.lastName,
                    email: formData.email,
                    subject: formData.subject,
                    timeline: formData.timeline,
                    project: formData.project
                })
            })
            const result = await res.json();
            if (res.ok) {
                alert(result.message);
                window.location.reload();
                setSubmit(false);
            }
        } catch (error) {
            alert(error.message || 'Something went wrong');
        }

        finally {
            setSubmit(false);
        }
    }
    return (
        <>
            <section className=" min-h-screen px-10 py-16 bg-[#fdfee8]">
                <div className="flex flex-col md:flex-row justify-evenly items-center w-full gap-10 ">

                    <div className="content space-y-9 md:w-1/2">
                        <h2 className="text-xl font-bold uppercase tracking-wider">
                            get a quote
                        </h2>

                        <p className="text-5xl font-thin">
                            Request a Quote for Your Next Project
                        </p>

                        <p className="text-md text-gray-700 leading-relaxed">
                            We'll get back to you with an estimate
                        </p>

                        <div className="">
                            <form onSubmit={onSubmit}>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                                    {/* First Name */}
                                    <div className="flex flex-col">
                                        <label htmlFor="firstName" className="text-sm mb-1">
                                            First Name
                                        </label>
                                        <input
                                            type="text"
                                            id="firstName"
                                            name="firstName"
                                            className="bg-transparent border-b border-black focus:outline-none py-1"
                                            value={formData.firstName}
                                            onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                                            required
                                        />
                                    </div>

                                    {/* Last Name */}
                                    <div className="flex flex-col">
                                        <label htmlFor="lastName" className="text-sm mb-1">
                                            Last Name
                                        </label>
                                        <input
                                            type="text"
                                            id="lastName"
                                            name="lastName"
                                            className="bg-transparent border-b border-black focus:outline-none py-1"
                                            value={formData.lastName}
                                            onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                                            required
                                        />
                                    </div>

                                    {/* Email */}
                                    <div className="flex flex-col">
                                        <label htmlFor="email" className="text-sm mb-1">
                                            Email
                                        </label>
                                        <input
                                            type="email"
                                            id="email"
                                            name="email"
                                            className="bg-transparent border-b border-black focus:outline-none py-1"
                                            value={formData.email}
                                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                            required
                                        />
                                    </div>

                                    {/* Subject */}
                                    <div className="flex flex-col">
                                        <label htmlFor="subject" className="text-sm mb-1">
                                            Subject
                                        </label>
                                        <input
                                            type="text"
                                            id="subject"
                                            name="subject"
                                            className="bg-transparent border-b border-black focus:outline-none py-1"
                                            value={formData.fsubject}
                                            onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                                        />
                                    </div>

                                    {/* Timeline */}
                                    <div className="flex flex-col">
                                        <label htmlFor="timeline" className="text-sm mb-3">
                                            When are you looking to start?
                                        </label>
                                        <select
                                            id="timeline"
                                            name="timeline"
                                            className="bg-transparent border-b border-black focus:outline-none py-1"
                                            value={formData.timeline}
                                            onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                                        >
                                            <option value="" disabled hidden></option>
                                            <option>ASAP</option>
                                            <option>1–3 months</option>
                                            <option>6 months and up</option>
                                        </select>
                                    </div>

                                    {/* Project Type */}
                                    <div className="flex flex-col">
                                        <label htmlFor="project" className="text-sm mb-3">
                                            What do you want to build / remodel?
                                        </label>
                                        <input
                                            type="text"
                                            id="project"
                                            name="project"
                                            className="bg-transparent border-b border-black focus:outline-none py-1"
                                            value={formData.project}
                                            onChange={(e) => setFormData({ ...formData, project: e.target.value })}
                                        />
                                    </div>

                                </div>
                                <button className="group bg-black text-white font-bold px-6 py-3 w-52 rounded-xl shadow-md hover:bg-[#8f8348]   transition duration-300 mt-10"
                                    type="submit" disabled={submit}>
                                    {submit ? 'Submitting...' : 'Get a quote'}
                                </button>
                            </form>

                        </div>
                    </div>

                    <div className="image w-full md:w-1/2">
                        <img
                            src="/assets/images/getQ/gtq.png"
                            alt="About Renovyte"
                            className="rounded-xl shadow-md  object-cover"
                        />
                    </div>

                </div>
            </section>

            <section className='bg-white min-h-[50vh] p-10 py-16'>
                <div className='m-auto bg-[#2c2a20] rounded-md text-white text-center space-y-7 p-10 py-20 px-[30px]'>
                    <h1 className='text-xl font-bold uppercase tracking-wider'>contact us</h1>
                    <p className='text-3xl font-thin'>For any inquiries or questions contact us:</p>
                    <div className='grid grid-cols-1 gap-10 md:grid-cols-4'>
                        <div className=" space-y-3">
                            <h1 className=' uppercase tracking-wider '>Address</h1>
                            <p className=''>500 Terry Francine St, San Francisco, CA 94158</p>
                        </div>
                        <div className="space-y-3">
                            <h1 className=' uppercase tracking-wider '>office hours</h1>
                            <p className=''>Monday - Friday: <br />7AM - 5PM</p>
                        </div>
                        <div className="space-y-3">
                            <h1 className=' uppercase tracking-wider '>email</h1>
                            <p className=''>www.renovyte.com</p>
                        </div>
                        <div className="space-y-3">
                            <h1 className=' uppercase tracking-wider '>phone number</h1>
                            <p className=''>+1 (555) 123-4567</p>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}

export default GetAQuote