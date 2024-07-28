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
  defaultValue,
  setValue,
  getValues,
}: {
  icon: ReactNode;
  name: string;
  formState: any;
  register: any;
  placeholder: string;
  validations: any;
  defaultValue?: string;
  setValue: any;
  getValues: any;
}) {
  useEffect(() => {
    if (defaultValue) {
      setValue(name, defaultValue);
    } else {
      setValue(name, "");
    }
  }, [defaultValue]);
  return (
    <div>
      <div className={styles.rowForInput}>
        <span className={styles.prefix}>{icon}</span>
        <input
          placeholder={placeholder}
          type={name}
          id={name}
          onInput={(e) => {
            setValue(name, (e.target as any).value);
          }}
          value={defaultValue ? getValues(name) : ""}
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
