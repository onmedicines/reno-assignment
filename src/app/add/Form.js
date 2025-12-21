"use client";

import { useForm } from "react-hook-form";

export default function Form() {
  const { register, handleSubmit } = useForm();
  const onSubmit = (data) => console.log(data);

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...register("name", { required: true })} />
      <input {...register("emailId", { required: true })} />
      <input {...register("contact", { required: true })} />
      <input {...register("address", { required: true })} />
      <input {...register("city", { required: true })} />
      <input {...register("state", { required: true })} />
      <button type="submit">Submit</button>
    </form>
  );
}
