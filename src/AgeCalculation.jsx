import { personsData } from "./personData";

function AgeCalculation() {

  const calculateAge = (dateOfBirth) => {

    const birthDate = new Date(dateOfBirth);

    const currentDate = new Date();

    let age =
      currentDate.getFullYear() -
      birthDate.getFullYear();

    const monthDifference =
      currentDate.getMonth() -
      birthDate.getMonth();

    if (
      monthDifference < 0 ||
      (
        monthDifference === 0 &&
        currentDate.getDate() < birthDate.getDate()
      )
    ) {
      age--;
    }

    return age;
  };

  return (
    <div style={{ padding: "20px" }}>

    

      {
        personsData.map((person, index) => (

          <div
            key={index}
            style={{
              padding: "10px",
              marginBottom: "10px",
              width: "300px"
            }}
          >

            <h3>Name: {person.name}</h3>

            <p>
              Date of Birth:
              {" "}
              {person.dateOfBirth}
            </p>

            <p>
              Age:
              {" "}
              {calculateAge(person.dateOfBirth)}
            </p>

          </div>
        ))
      }

    </div>
  );
}

export default AgeCalculation;