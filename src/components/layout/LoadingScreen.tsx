interface LoadingScreenProps {
  label?: string;
}

const LoadingScreen = ({ label = 'Loading...' }: LoadingScreenProps) => (
  <div className="min-h-screen bg-brand-soil pt-20 flex items-center justify-center px-4">
    <div className="w-full max-w-sm space-y-4" role="status" aria-live="polite">
      <div className="h-2 bg-brand-bedrock rounded-full overflow-hidden">
        <div className="h-full w-1/3 bg-brand-ember rounded-full animate-pulse" />
      </div>
      <div className="space-y-2">
        <div className="h-4 bg-brand-bedrock rounded animate-pulse w-3/4 mx-auto" />
        <div className="h-3 bg-brand-bedrock/80 rounded animate-pulse w-1/2 mx-auto" />
      </div>
      <p className="text-brand-loam text-sm text-center">{label}</p>
    </div>
  </div>
);

export default LoadingScreen;
