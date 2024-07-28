import styles from "./custom-input.module.scss";
import { ReactNode } from "react";

export default function CustomInput({
  icon,
  placeholder,
  name,
  formState,
  validations,
  register,
  defaultValue,
}: {
  icon: ReactNode;
  name: string;
  formState: any;
  register: any;
  placeholder: string;
  validations: any;
  defaultValue?: string;
}) {
  return (
    <div>
      <div className={styles.rowForInput}>
        <span className={styles.prefix}>{icon}</span>
        <input
          placeholder={placeholder}
          type={name}
          id={name}
          value={defaultValue || ""}
          aria-invalid={formState.errors.name ? "true" : "false"}
          {...register(name, validations)}
        />
      </div>
      {formState.errors[name]?.message && (
        <span className={styles.error}>{formState.errors[name]?.message}</span>
      )}
    </div>
  );
}
