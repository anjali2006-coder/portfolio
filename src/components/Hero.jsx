import React from 'react';

function Hero(){

    return(
        <div id='hero' className='flex flex-col sm:flex-row justify-between items-center gap-6 py-12 sm:py-16 md:py-20 px-4 sm:px-8 md:px-12 lg:px-24 xl:px-40
        w-full overflow-hidden text-gray-700 dark:text-white'>
            <div className='flex flex-col gap-4 sm:gap-5 md:gap-6 max-w-lg'>
                <p className='text-base sm:text-lg md:text-lg'>Hello, I am Anjali Bahuguna</p>
                <h1 className='text-3xl sm:text-4xl md:text-5xl font-extrabold text-blue-500'>Front-End Developer & UI/UX Designer.</h1>
                <p className='text-base sm:text-lg md:text-lg'>Crafting beautiful and functional web experiences. Best in class design and development
                    services to bring your ideas to life.
                </p>
            </div>
            <div className='bg-blue-300 h-74 w-74 rounded-xl flex items-center justify-center'>
                <div className='bg-blue-300 h-64 w-64 rounded-xl border border-1 border-blue-400 shadow-xl/30'>
                <img src="/src/assets/hero-img.png" alt="Anjali Bahuguna"/>
                </div>
            </div>
        </div>
    )
}

export default Hero;