    import React from 'react';

    function Skills(){
        return(
            <div id='skills' className='flex flex-col gap-6 py-16 sm:py-20 px-4 sm:px-8 md:px-12 lg:px-24 xl:px-40 w-full overflow-hidden text-gray-700 dark:text-white text-center'>
                <h2 className='text-3xl sm:text-4xl lg:text-5xl font-extrabold text-blue-500'>Skills</h2>
                <p className='text-base sm:text-lg max-w-full mx-auto'>My toolkit for designing and building calm, peaceful and user friendly web experiences includes a wide range of technologies.</p>
                <ul className='text-sm sm:text-base lg:text-lg max-w-full mx-auto flex flex-row gap-2 sm:gap-3 md:gap-4 flex-wrap justify-center'>
                    <li className='bg-blue-400 px-3 py-2 sm:px-4 sm:py-2 rounded-lg sm:rounded-xl hover:bg-blue-500 transition-colors'>HTML</li>
                    <li className='bg-blue-400 px-3 py-2 sm:px-4 sm:py-2 rounded-lg sm:rounded-xl hover:bg-blue-500 transition-colors'>CSS</li>
                    <li className='bg-blue-400 px-3 py-2 sm:px-4 sm:py-2 rounded-lg sm:rounded-xl hover:bg-blue-500 transition-colors'>JavaScript</li>
                    <li className='bg-blue-400 px-3 py-2 sm:px-4 sm:py-2 rounded-lg sm:rounded-xl hover:bg-blue-500 transition-colors'>React</li>
                    <li className='bg-blue-400 px-3 py-2 sm:px-4 sm:py-2 rounded-lg sm:rounded-xl hover:bg-blue-500 transition-colors'>Figma</li>
                    <li className='bg-blue-400 px-3 py-2 sm:px-4 sm:py-2 rounded-lg sm:rounded-xl hover:bg-blue-500 transition-colors'>Git</li>
                </ul>
            </div>
        )   
    }

    export default Skills;
