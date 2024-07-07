"use client";

import styles from "./page.module.scss";
import OtherPageLayout from "@/app/components/other-pages-layout/_layout";
import { signIn } from "next-auth/react";
import { useForm, SubmitHandler } from "react-hook-form";

type formInputs = {
  email: string;
  password: string;
};

export default function LoginPage() {
  const { register, handleSubmit, watch, formState } = useForm<formInputs>({
    mode: "onChange",
  });
  const onSubmit: SubmitHandler<formInputs> = (data) => {
    signIn("credentials");
  };

  return (
    <OtherPageLayout>
      <div className={styles.loginContainer}>
        <div className={styles.title}>ورود به پنل ادمین</div>
        <form className={styles.loginForm} onSubmit={handleSubmit(onSubmit)}>
          <div>
            <label htmlFor="email">ایمیل :</label>
            <input
              type="email"
              id="email"
              placeholder="example@info.com"
              aria-invalid={formState.errors.email ? "true" : "false"}
              {...register("email", {
                required: "ایمیل اجباری است",
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: "ایمیل معتبر نمیباشد",
                },
              })}
            />
            {formState.errors.email?.message && (
              <span className={styles.error}>
                {formState.errors.email?.message}
              </span>
            )}
          </div>
          <div>
            <label htmlFor="password">پسورد :</label>
            <input
              type="password"
              id="password"
              placeholder="*****"
              {...register("password", {
                required: "رمز عبور اجباری است",
                minLength: {
                  value: 5,
                  message: "حداقل طول رمز عبور ۵ کاراکتر است",
                },
              })}
            />
            {formState.errors.password?.message && (
              <span className={styles.error}>
                {formState.errors.password?.message}
              </span>
            )}
          </div>
          <button
            type="submit"
            disabled={!formState.isDirty || !formState.isValid}
          >
            ورود
          </button>
        </form>
      </div>
    </OtherPageLayout>
  );
}
