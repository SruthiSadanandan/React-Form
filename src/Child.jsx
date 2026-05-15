// function Child(props) {
//     return <h2> Name:{props.name}, Age:{props.age}</h2>
// }
// export default Child; 

function Child(props) {
    const { name, age, degree, mobile, email, password } = props; //destructuring
    return <h2> Name:{name}, Age:{age}, Degree:{degree}, Mobile:{mobile}, Email:{email}, Password:{password}
    </h2>
}
export default Child; 