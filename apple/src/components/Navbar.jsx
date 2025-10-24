import React from "react";
import{navList} from "../constants/index"
function Navbar(){
    return(
       <header>
            <nav>
                <img src="/logo.svg" alt="" />
                <ul>
                    {
                       navList.map((index)=> {
                            return(
                            <li key={index.label}>
                                <a href={index.label}>{index.label}</a>
                            </li>
                            )
                        })
                    }
                </ul>
                <div className="flex-center gap-3">
                        <button><img src="/search.svg" alt="" /></button>
                        <button><img src="/cart.svg" alt="" /></button>

                </div>
            </nav>
       </header>
    )
}
export default Navbar