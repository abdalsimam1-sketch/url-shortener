type SubmitButtonProps = React.ComponentProps<"button"> & {
  label: string;
};

export const SubmitButton = ({ label, ...rest }: SubmitButtonProps) => {
  return (
    <button
      className="bg-purple-950 hover:bg-purple-900 py-1 text-white w-full rounded cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
      {...rest}
    >
      {label}
    </button>
  );
};
