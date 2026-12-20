interface props {
  title?: string;
  className?: string;
  onClick?: () => void;
}

const Button = ({ title, className, onClick }: props): React.JSX.Element => {
  return (
    <button className={`rounded-3xl py-2 px-5 ${className}`} onClick={onClick}>
      {title}
    </button>
  );
};

export default Button;
