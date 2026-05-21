import InputProps from './InputProps';

const InputHandler = ({ email, setEmail }) => {

  return (
    <>
      <InputProps
        placeholder="add email"
        value={email}
        onChange={setEmail}
      />

      <InputProps placeholder="name" />
    </>
  )
}

export default InputHandler;