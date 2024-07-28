"use client";

import styles from "./custom-input.module.scss";
import { ReactNode, useEffect, useState } from "react";

export default function CustomInput({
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
        <input
          placeholder={placeholder}
          type={name}
          id={name}
          autoComplete={name === "password" ? "new-password" : "off"}
          aria-invalid={formState.errors[name] ? "true" : "false"}
          {...register(name, validations)}
        />
      </div>
      {formState.errors[name]?.message && (
        <span className={styles.error}>{formState.errors[name]?.message}</span>
      )}
    </div>
  );
}
