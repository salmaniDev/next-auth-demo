"use client";

import { login } from "@/app/login/actions";
import { useActionState } from "react";
import { useFormStatus } from "react-dom";

export const LoginForm = () => {
  const [state, loginAction] = useActionState(login, undefined);

  return (
    <form action={loginAction} className="flex max-w-[300px] flex-col gap-2">
      <div className="flex flex-col gap-2">
        <input id="email" name="email" placeholder="email" />
        {state?.errors.email && (
          <p className="text-red-500">{state.errors.email}</p>
        )}
      </div>

      <div className="flex flex-col gap-2">
        <input id="password" name="password" placeholder="password" />
        {state?.errors.password && (
          <p className="text-red-500">{state.errors.password}</p>
        )}
      </div>
      <SubmitButton />
    </form>
  );
};

const SubmitButton = () => {
  const { pending } = useFormStatus();

  return <button disabled={pending}>{pending ? "loading" : "login"}</button>;
};
