const RAMO =
  "M20.3 53.1C16.5 52.5 14.7 48.9 15.2 45 19.1 45.9 21.3 49.3 20.3 53.1zM14 48.4C11 51.3 6.7 50.6 3.6 47.6 6.9 44.7 11.3 45 14 48.4zM14 48.4C10.8 46.7 10.2 43 11.8 39.6 15.1 41.6 16 45.3 14 48.4zM9.5 42C6 43.8 2.4 41.9.4 38.3 4.2 36.7 8.1 38.2 9.5 42zM9.5 42C7.1 39.6 7.7 36.1 10.1 33.5 12.5 36.2 12.2 39.8 9.5 42zM7.2 34.5C3.6 35.1.9 32.3.2 28.5 4.1 28.2 7.1 30.7 7.2 34.5zM7.2 34.5C5.8 31.6 7.3 28.7 10.2 27.1 11.5 30.2 10.3 33.3 7.2 34.5zM7.4 26.7C4 26.1 2.4 22.9 2.8 19.3 6.4 20.2 8.3 23.3 7.4 26.7zM7.4 26.7C6.9 23.7 9.1 21.6 12.1 21 12.4 24.1 10.4 26.5 7.4 26.7zM9.9 19.3C7.1 17.8 6.6 14.5 8 11.5 10.9 13.3 11.7 16.5 9.9 19.3zM9.9 19.3C10.4 16.5 12.9 15.3 15.8 15.6 15.1 18.5 12.6 20 9.9 19.3z";

/** Coroa de louros em volta do que venceu: um número, um nome. */
export function Louro({ children, altura = 48 }: { children: React.ReactNode; altura?: number }) {
  const ramo = (
    <svg viewBox="0 11 22 43" height={altura} width={(altura * 22) / 43} fill="currentColor" aria-hidden>
      <path d={RAMO} />
    </svg>
  );
  return (
    <span className="inline-flex items-center gap-2">
      {ramo}
      {children}
      <span className="-scale-x-100">{ramo}</span>
    </span>
  );
}
