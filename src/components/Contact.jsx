import React from 'react';

function Contact(){
    return(
        <div  id="contact" className='flex flex-col gap-6 py-6 sm:py-12 md:py-16 px-4 sm:px-8 md:px-12 lg-px-24 xl:px-40 w-full 
        overflow-hidden items-center text-center text-gray-700 dark:text-white'>
            <h2 className='text-3xl font-extrabold text-blue-500'>Contact</h2>
            <div className='w-full flex flex-row justify-center gap-6 sm:gap-12 md:gap-16 lg:gap-24 xl:gap-40 flex-wrap '>
            <div>
                <p>Feel free to react out anytime.</p>
                <p><span className="font-bold text-blue-500">Email: </span> bahguauna@gmail.com</p>
            </div>
            <div className="w-full max-w-md">
                <form className="flex flex-col gap-4">
                    <input type="text" placeholder="Your Name" className="bg-gray-200 dark:bg-gray-800 text-gray-700 dark:text-white placeholder:text-gray-500 border border-2 border-blue-300 rounded-md py-2 px-4   focus:outline-none focus:ring-2 focus:ring-blue-500"/>
                    <input type="email" placeholder="Your Email" className="bg-gray-200 dark:bg-gray-800 text-gray-700 dark:text-white placeholder:text-gray-500 border border-2 border-blue-300  rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500"/>
                    <textarea placeholder="Your Message" rows="4" className="bg-gray-200 dark:bg-gray-800 text-gray-700 dark:text-white placeholder:text-gray-500 border border-2 border-blue-300  rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500"></textarea>
                    <button type="submit" className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-md transition duration=3">Send Message</button>
                </form>
            </div>
            </div>
        </div>
    )
}

export default Contact;