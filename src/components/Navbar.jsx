import React from "react";
import ThemeToggleBtn from "./ThemeToggleBtn";

function Navbar({theme,setTheme}){

    //use state to manage the mobile menu open/close state
    const [sidebarOpen, setSidebarOpen]= React.useState(false);

    return(
       <div className="flex justify-between items-center px-4 sm:px-12 lg:px-24 xl:px-40 py-4 sticky top-0 z-20 backdrop-blur-xl font-medium bg-white/50 dark:bg-gray-900/70">

       <h1 className="text-blue-500 text-2xl font-extrabold">Anjali.</h1>
       
       <div className={`text-gray-700 dark:text-white sm:text-sm ${!sidebarOpen?'max-sm:w-0 overflow-hidden':'max-sm:w-60 max-sm:pl-10'} max-sm:fixed top-0 bottom-0 right-0 
       max-sm:min-h-screen max-sm:h-full max-sm:flex-col max-sm:bg-primary max-sm:text-white max-sm:pt-20 flex 
       sm:items-center gap-5 transition-all`}>

        <img src='/src/assets/close-icon.png' className="w-5 absolute right-4 top-4 sm:hidden" onClick={()=>setSidebarOpen(false)}/>
        <a href="#hero" className="sm:hover:border-b">Home</a>
        <a href="#about" className="sm:hover:border-b">About</a>
        <a href="#projects" className="sm:hover:border-b">Project</a>
        <a href="#contact" className="sm:hover:border-b">Contact</a>
       </div>

        <div className="cursor-pointer w-8 gap-2 sm:gap-4 flex items-center justify-center h-8" >
            <ThemeToggleBtn theme={theme} setTheme={setTheme}/>
            <div className="sm:hidden flex items-center justify-center">
                <span className="material-symbols-outlined" onClick={()=>setSidebarOpen(true)}>arrow_menu_open </span>
            </div>
        </div>
       </div>
    )
}

export default Navbar;