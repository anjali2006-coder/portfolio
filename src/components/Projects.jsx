import React from'react';

function Projects(){

    const projects = [
        {
            title: 'Portfolio Website',
            description: 'A personal portolio website designed to showcase my work, skills. Built with React and styled with Tailwind CSS.',
            link:'https/github.com/anjalibahguguna/portfolio'
        },
        {
            title: 'E-commerce Website',
            description: 'An e-commerce website built with React and Node.js, featuring a user-friendly interface and secure payment integration.',
            link:'https/github.com/anjalibahguguna/e-commerce'
        },
        {
            title: 'Blog Platform',
            description: 'A blogging platform built with React and Firebase, allowing users to create and share their own blogs with a clean and intuitive design.',
            link:'https/github.com/anjalibahguguna/blog-platform'
        }

    ]
    return(
        <div id='projects' className='bg-blue-300 flex flex-col gap-6 py-12 sm:py-16 md:py-20 px-4 sm:px-8 md:px-12 lg:px-24 xl:px-40 w-full overflow-hidden text-gray-700 dark:text-white text-center'>
            <h2 className='text-3xl sm:text-4xl md:text-5xl font-extrabold text-blue-500'>Projects</h2>
            <p>_________</p>
            <p className='text-base sm:text-lg dark:text-gray-900'>Here are some of my recent projects that showcase my skills and expertise in front-end development and UI/UX design. Each project is a testament to my commitment to creating beautiful, functional, and user-friendly web experiences.</p>

            <div className='w-full flex flex-col sm:flex-col md:flex-row lg:flex-row gap-4 sm:gap-6 justify-center'>
                {projects.map((project, index) => (
                    <div className='bg-gray-200 dark:bg-gray-800 rounded-lg flex flex-col gap-2 py-4 px-4 sm:py-6 sm:px-6 outline outline-2 sm:outline-3 outline-blue-500 outline-offset-2 shadow-lg hover:shadow-xl transition-shadow' key={index}>
                        <h3 className='text-xl sm:text-2xl font-bold text-blue-500 py-2'>{project.title}</h3>
                        <p className='text-sm sm:text-base lg:text-lg text-justify flex-grow'>{project.description}</p>
                        <a href={project.link} className='w-full sm:w-[70%] md:w-[60%] lg:w-[50%] mx-auto bg-blue-400 dark:border dark:border-blue-900 dark:bg-transparent text-white py-2 px-4 rounded-md hover:cursor-pointer hover:bg-blue-500 dark:hover:bg-blue-900 transition duration-300'> View Project</a>
                    </div>
                ))}
            </div>
        </div>  
    );
}
export default Projects;