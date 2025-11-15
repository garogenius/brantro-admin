"use client";

import TextFormInput from "@/components/form/TextFormInput";
import PasswordFormInput from "@/components/form/PasswordFormInput";
import useSignIn from "../../../../../hooks/useSignIn";
import { Button, FormCheck, Spinner } from "react-bootstrap";
import Link from "next/link";

const LoginForm = () => {
  const { loading, login, control } = useSignIn();

  return (
    <form className="authentication-form" onSubmit={login}>
      <TextFormInput
        control={control}
        name="username"
        containerClassName="mb-3"
        label="Email"
        id="username-id"
        placeholder="Enter your email"
      />

      <PasswordFormInput
        control={control}
        name="password"
        containerClassName="mb-3"
        placeholder="Enter your password"
        id="password-id"
        label={
          <>
            <Link
              href="/auth/reset-pass"
              className="float-end text-muted text-unline-dashed ms-1"
            >
              Reset password
            </Link>
            <label className="form-label" htmlFor="password-id">
              Password
            </label>
          </>
        }
      />

      <div className="mb-3">
        <FormCheck label="Remember me" id="sign-in" />
      </div>
      <div className="d-grid w-100">
        <Button variant="primary" type="submit" disabled={loading}>
          {loading ? (
            <div className="d-flex align-items-center justify-content-center gap-2">
              <Spinner />
              <span>Signing In...</span>
            </div>
          ) : (
            "Sign In"
          )}
        </Button>
      </div>
    </form>
  );
};

export default LoginForm;
