import React, { use } from "react";
import { useEffect } from "react";

const ThemeToggleBtn = ({theme,setTheme}) => {

    //use Effects
    useEffect(()=>{
        const prefersDarkMode = window.matchMedia('(prefers-color-scheme:dark)').matches;
        setTheme(theme || (prefersDarkMode? 'dark':'light'));
    },[])
    
    useEffect(()=>{
        if(theme==='dark'){
            document.documentElement.classList.add('dark');
        }else{
            document.documentElement.classList.remove('dark');
        }
        localStorage.setItem('theme',theme);
    },[theme])

    return(
        <>
         <button>
            {theme === 'dark' ?(
                <span  onClick={()=>setTheme('light')} className="material-symbols-outlined text-white">wb_sunny</span>
                
            ):(
                <span onClick={()=>setTheme('dark')} className="material-symbols-outlined ">dark_mode</span>
            )}
         </button>
        </>
    )
}
export default ThemeToggleBtn