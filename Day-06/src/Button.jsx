
function Button() {

    // 1. Normal event handler
    const handleClick1 = () => console.log("Ouch!");

    // 2. Passing arguments
    const handleClick2 = (name) =>
        console.log(`${name}, stop clicking me!`);

    // 3. Event object
    const handleClick3 = (event) => {
        console.log(event);
        console.log(event.type);
        console.log(event.target);
        console.log(event.currentTarget);
    };

    return (
        <div>
            {/* Function reference */}
            <button onClick={handleClick1}>
                Click Me
            </button>

            {/* Inline arrow function */}
            <button onClick={() => console.log("Inline click!")}>
                Inline Click
            </button>

            {/* Passing arguments */}
            <button onClick={() => handleClick2("Vikram")}>
                Pass Argument
            </button>

            {/* Event object */}
            <button onClick={handleClick3}>
                Event Object
            </button>
        </div>
    );
}

export default Button;
