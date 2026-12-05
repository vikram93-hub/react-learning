import React, {useState} from 'react';

function MyComponent() {

    const [name, setName] = useState("Guest");
    const [age, setAge] = useState(0);
    const[isEmployed, setIsEmployed] = useState(false);

    const updateName = () => {
        setName("John");
    }

    const increaseAge = () => {
        setAge(age + 1);
    }

    const employmentStatus = () => {
        setIsEmployed(!isEmployed);
    }

    return(
        <div>
            <p>Name: {name}</p>
            <button onClick = {updateName}> set name </button>

            <p>Age: {age}</p>
            <button onClick = {increaseAge}> set age </button>

            <p>isEmployed : {isEmployed ? "Yes" : "No"}</p>
            <button onClick = {employmentStatus}> set employment status </button>
        </div>
    );
}
export default MyComponent