"use client";

import styles from "./custom-textarea.module.scss";
import { ReactNode } from "react";

export default function CustomTextArea({
  icon,
  placeholder,
  name,
  formState,
  validations,
  register,
}: {
  icon: ReactNode;
  name: string;
  formState: any;
  register: any;
  placeholder: string;
  validations: any;
}) {
  return (
    <div>
      <div className={styles.rowForInput}>
        <span className={styles.prefix}>{icon}</span>
        <textarea
          className={styles.textarea}
          placeholder={placeholder}
          type={name}
          id={name}
          autoComplete={name === "password" ? "new-password" : "off"}
          aria-invalid={formState.errors[name] ? "true" : "false"}
          {...register(name, validations)}
        ></textarea>
      </div>
      {formState.errors[name]?.message && (
        <span className={styles.error}>{formState.errors[name]?.message}</span>
      )}
    </div>
  );
}
