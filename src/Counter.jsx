function Counter() {
    let count = 0;
    function incrementCount() {
        count++;
        console.log(count);
    }
    return (
        <>
            <h1>Counter</h1>
            <h2>Count: {count}</h2>
            <button onClick={incrementCount} className="btn-primary">
                Increment
            </button>
        </>
    )
}
export default Counter;