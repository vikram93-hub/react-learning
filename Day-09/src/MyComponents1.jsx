//UPDATE STATE OF ARRAYS

import React, {useState} from 'react';

function MyComponent1() {

    const[fruits, setFruits] = useState(['Apple', 'Banana', 'Mango']);

    function handleAddFruit() {

        const fruitInput = document.getElementById('fruitInput').value;
        document.getElementById('fruitInput').value = '';
        setFruits([...fruits, fruitInput]);
       
    }
    function handleRemoveFruit(index) {

        setFruits(fruits.filter((_, i) => i !== index));

    }


    return(<div> 
            <h2>Fruits List</h2>
            <ul>
                {fruits.map((fruit, index) => ( <li onClick={() => handleRemoveFruit(index)} key={index}>{fruit}</li>))}
            </ul>
            <input type="text" placeholder="Enter a fruit" id="fruitInput" />
            <button onClick={handleAddFruit}>Add Fruit</button>
           
      
        
           </div>);

}

export default MyComponent1;