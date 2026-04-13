type LoadingScreenProps = {
  message: string;
};

export function LoadingScreen({ message }: LoadingScreenProps) {
  return (
    <main className="grid min-h-screen place-items-center gap-3.5">
      <div className="h-11 w-11 animate-spin rounded-full border-4 border-line border-t-brand" />
      <p>{message}</p>
    </main>
  );
}
