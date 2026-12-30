type InputProps = React.ComponentProps<"input"> & {
  label: string;
  error?: string;
};

export const Input = ({ label, error, ...rest }: InputProps) => {
  return (
    <div>
      <div className="flex justify-between items-center">
        <label htmlFor={label} className="text-gray-700 text-captions">
          {label}
        </label>
        {error && (
          <p className="text-red-400 text-captions font-bold">{error}</p>
        )}
      </div>
      <input
        {...rest}
        id={label}
        className={`border  focus:border-purple-900 outline-none w-full rounded pl-3 py-1 ${error ? "border-red-400" : "border-gray-300"}`}
      />
    </div>
  );
};
