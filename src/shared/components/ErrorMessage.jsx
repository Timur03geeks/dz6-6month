const ErrorMessage = ({ message }) => {
  return (
    <div>
        <h2 className="text-red-500 text-center text-xl">{message}</h2>
    </div>
  );
}

export default ErrorMessage;