const LoadingSpinner = ({ text = "Loading..." }: { text?: string }) => (
  <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-background">
    <div className="h-10 w-10 rounded-full border-4 border-muted border-t-primary animate-spinner" />
    <p className="text-sm text-muted-foreground">{text}</p>
  </div>
);

export default LoadingSpinner;
