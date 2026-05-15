function Event() {
    console.log("Component rendered");

    const handleChange = (event) => {
        console.log("Typing:", event.target.value);
    };

    return (
        <input type="text" onChange={handleChange} />
    );
}

export default Event; 