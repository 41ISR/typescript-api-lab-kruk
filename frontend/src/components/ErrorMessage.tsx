interface ErrorMessageProps {
  message: string;
  onRetry?: () => void;
}

export const ErrorMessage = ({ message, onRetry }: ErrorMessageProps) => {
  return (
    <div className="empty-state">
      <div className="empty-state-icon">⚠️</div>
      <h2 className="empty-state-title">Oops! Something went wrong</h2>
      <p className="empty-state-text">{message}</p>
      {onRetry && (
        <button onClick={onRetry} className="primary-button" style={{ marginTop: "16px" }}>
          Try Again
        </button>
      )}
    </div>
  );
};
