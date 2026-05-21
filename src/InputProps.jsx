const InputProps = ({ placeholder, value, onChange }) => {

    const Johns = {
        name: "jog",
        age: 12
    }

    const { name: username, age } = Johns;

    console.log(username, age);

    return (
        <div>
            <input
                type="text"
                placeholder={placeholder}
                value={value}
                onChange={(e) => {
                    onChange?.(e.target.value)
                }}
            />
        </div>
    )
}

export default InputProps;