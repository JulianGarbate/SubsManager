export function Logo({ size = 'md', showText = true }: { size?: 'sm' | 'md' | 'lg'; showText?: boolean }) {
  const sizeMap = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-16 h-16',
  };

  const textSizeMap = {
    sm: 'text-lg',
    md: 'text-xl',
    lg: 'text-3xl',
  };

  return (
    <div className="flex items-center gap-2">
      <svg
        viewBox="0 0 40 40"
        className={`${sizeMap[size]} bg-gradient-to-br from-purple-600 to-blue-600 rounded-lg p-1`}
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect width="40" height="40" fill="none" />
        {/* S shape */}
        <path
          d="M 12 10 Q 12 10 20 10 Q 28 10 28 15 Q 28 18 24 20 Q 28 22 28 25 Q 28 30 20 30 Q 12 30 12 30"
          fill="none"
          stroke="white"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Dollar sign */}
        <line x1="20" y1="8" x2="20" y2="32" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
      {showText && (
        <span className={`font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent ${textSizeMap[size]}`}>
          SubsManager
        </span>
      )}
    </div>
  );
}
