const LoadingSpinner = ({ size = 'md', message = '' }) => {
  const sizes = { sm: 'w-6 h-6', md: 'w-10 h-10', lg: 'w-16 h-16' };

  return (
    <div className="flex flex-col items-center justify-center gap-4">
      <div
        className={`${sizes[size]} border-4 rounded-full animate-spin`}
        style={{ borderColor: 'var(--color-gold-pale)', borderTopColor: 'var(--color-gold)' }}
      />
      {message && (
        <p className="text-sm" style={{ color: 'var(--color-text-muted)', fontFamily: 'var(--font-sans)' }}>
          {message}
        </p>
      )}
    </div>
  );
};

export default LoadingSpinner;
