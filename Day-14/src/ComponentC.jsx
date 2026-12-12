import ComponentD from "./ComponentD.jsx"

import React, {useContext} from "react"
import { UserContext } from "./ComponentA.jsx"

function ComponentC(){

    const user = useContext(UserContext);

    return(<div className="Box">
        <h1>ComponentC</h1>
        <h2>{`hello man ${user}`}</h2>
            <ComponentD/>

    </div>)

}

export default ComponentC