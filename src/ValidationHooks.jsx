import { useForm } from "react-hook-form";

function ValidationHooks() {
    const { register, handleSubmit, formState: { errors } } = useForm();
    return (
        <form onSubmit={handleSubmit(data => console.log(data))}>
            <input {...register("name", { required: true })} placeholder="name" />
            {errors.name && <p>Required</p>}
            <input {...register("email", { required: true })} placeholder="email" />
            {errors.email && <p>Required</p>}
            <input type="password" {...register("password", { required: true, minLength: 6 })} placeholder="Password" />
            {errors.password?.type === "required" && <p>password is required</p>}
            {errors.password?.type === "minLength" && <p>Min 6 Chars</p>}
            Your name is 
            <button>Submit</button>
        </form>
    );
}
export default ValidationHooks


