import React from "react";

function About(){
    return(
        <div id='about' className='flex flex-col gap-6 py-20 px-4 sm:px-12 lg:px-24 xl:px-40
        w-full overflow-hidden text-gray-700 dark:text-white text-center'>
            <h2 className='text-5xl text-extrabold text-blue-500'>About Me</h2>
            <p className='text-lg'>I am a passionate Front-End Developer and UI/UX
                 Designer with a knack for creating visually stunning and user-friendly web experiences.
                 With a strong foundation in HTML, CSS, JavaScript, and React,
                  I specialize in crafting responsive and engaging websites that captivate users and drive results.</p>
            <p className='text-lg'>My design philosophy revolves around simplicity, functionality,
                 and aesthetics. I believe that great design should not only look good but also 
                 provide an intuitive and seamless user experience. Whether it's designing a sleek 
                 landing page or developing a complex web application, I strive to deliver high-quality work that exceeds client expectations.</p>
            <p className='text-lg'>In addition to my technical skills, I am a strong communicator
                 and collaborator. I enjoy working closely with clients to understand their
                  vision and goals, and I am committed to delivering solutions that align with their needs.
                   I am always eager to learn new technologies and stay up-to-date with industry trends to ensure that my work remains innovative and effective.</p>
        </div>
    )
}

export default About;