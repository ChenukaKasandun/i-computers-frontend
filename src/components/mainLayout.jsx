import { Outlet } from "react-router-dom";
import Header from "./header";


// Main layout to renderheader in the every file
export default function MainLayout(){


    return(

        <div className="w-full min-h-screen  min-h-screen bg-background text-text">

            <Header/>

            <main>
                <Outlet/>
            </main>


        </div>


    );

    
}