import type {
  InputHTMLAttributes,
  ReactNode,
  SelectHTMLAttributes,
} from "react";

type BaseFieldProps = {
  label: string;
};

type InputFieldProps = BaseFieldProps &
  InputHTMLAttributes<HTMLInputElement> & {
    as?: "input";
  };

type SelectFieldProps = BaseFieldProps &
  SelectHTMLAttributes<HTMLSelectElement> & {
    as: "select";
    children: ReactNode;
  };

type FormFieldProps = InputFieldProps | SelectFieldProps;

const controlClassName =
  "w-full rounded-lg border border-line bg-[#fbfcfb] px-3.5 py-[13px] text-ink outline-none transition focus:border-brand focus:shadow-[0_0_0_4px_rgba(31,138,100,0.14)]";

export function FormField(props: FormFieldProps) {
  return (
    <label className="grid gap-2 text-sm font-extrabold text-ink">
      {props.label}
      {props.as === "select" ? (
        <SelectControl {...props} />
      ) : (
        <InputControl {...props} />
      )}
    </label>
  );
}

function InputControl({ as, label, ...props }: InputFieldProps) {
  return <input className={controlClassName} {...props} />;
}

function SelectControl({ as, children, label, ...props }: SelectFieldProps) {
  return (
    <select className={controlClassName} {...props}>
      {children}
    </select>
  );
}
