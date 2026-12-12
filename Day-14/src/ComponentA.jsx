import React, { useState, createContext } from "react";
import ComponentB from "./ComponentB.jsx"

export const UserContext = createContext();

function ComponentA(){

    const[user, setUser] = useState("Bro");

    return(<div className="Box">
        <h1>ComponentA</h1>
        <h2>{`hello ${user}`}</h2>
        <UserContext.Provider value = {user}>
                <ComponentB user = {user}/>
        </UserContext.Provider>
    </div>)

}

export default ComponentA