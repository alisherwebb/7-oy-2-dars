import React, { useContext } from "react";
import { mainContext } from "../context/MainContext";

function Login() {
  const { dispatch } = useContext(mainContext);
  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);
    dispatch({ type: "LOGIN", payload: data });
    e.target.reset();
  };
  return (
    <div className="w-full h-full grow flex justify-center items-center">
      <div className="flex flex-col gap-5 shadow-2xl rounded-xl py-8 px-8 w-full mx-3 max-w-[600px] bg-gray-800">
        <h2 className="text-3xl text-center font-bold">LOGIN</h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-4">
            <input
              className="input w-full py-3 sm:py-6"
              type="text"
              name="login"
              placeholder="Login"
              required
            />

            <input
              className="input w-full py-3 sm:py-6"
              type="password"
              name="password"
              placeholder="Password"
              required
            />
          </div>
          <button className="btn btn-primary py-3 sm:py-4 font-bold" type="submit">
            Kirish
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;
