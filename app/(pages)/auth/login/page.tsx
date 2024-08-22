"use client";

import Navbar from "@/app/components/navbar";
import styles from "./page.module.scss";
import { signIn, SignInResponse } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useForm, SubmitHandler } from "react-hook-form";
import { showToast } from "react-next-toast";

export const runtime = "edge";
export const dynamic = "force-dynamic";
type formInputs = {
  email: string;
  password: string;
};

export default function LoginPage() {
  const router = useRouter();
  const { register, handleSubmit, getValues, formState } = useForm<formInputs>({
    mode: "onChange",
  });
  const onSubmit: SubmitHandler<formInputs> = (data) => {
    const formValues = getValues();
    signIn("credentials", {
      redirect: false,
      username: formValues.email,
      email: formValues.email,
      password: formValues.password,
    }).then((res?: SignInResponse) => {
      if (res && res.ok) {
        router.push("/admin");
        showToast.success("با موفقیت وارد شدید!");
      } else {
        showToast.error("نام کاربری یا رمز عبور اشتباه میباشد.");
      }
    });
  };

  return (
    <>
      <div className={styles.headerLayout}>
        <Navbar />
      </div>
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
                  value: 6,
                  message: "حداقل طول رمز عبور ۶ کاراکتر است",
                },
                maxLength: {
                  value: 22,
                  message: "حداکثر طول رمز عبور ۲۲ کاراکتر است",
                },
                pattern: {
                  value: /^[a-zA-Z0-9_]{6,22}$/i,
                  message: "رمز عبور فقط کاراکتر های انگلیسی باشد",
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
    </>
  );
}
