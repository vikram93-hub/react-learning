//useEffect(functions, [dependencies])

import React, {useState, useEffect} from 'react';

function MyComponent1(){

    const[width, setWidth] = useState(window.innerWidth);
    const[height, setHeight] = useState(window.innerHeight)

    window.addEventListener("resize", handleResize);
    console.log("EVENT LISTENER ADDED")

    function handleResize(){
        setWidth(window.innerWidth);
        setHeight(window.innerHeight);
    }

    return(<>
        <p>window width : {width}px</p>   
        <p>window height : {height}px</p>
    
    </>)

}

export default MyComponent1;