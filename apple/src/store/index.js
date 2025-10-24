import { create } from "zustand";

const  useMacbookStore = create((set)=> ({
    color: "#2e2c2e",
    scale: 0.07,

    setColor: (newColor)=> set({color: newColor}),
    setScale: (newScale)=> set({scale: newScale}),

    reset: ()=> set({color: "#2e2c2e", scale: 0.07})
}))

export default useMacbookStore