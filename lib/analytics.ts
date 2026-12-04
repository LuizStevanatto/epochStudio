// Plausible: sem cookies, então não precisa de banner. Sem NEXT_PUBLIC_PLAUSIBLE_DOMAIN o script não carrega e track() não faz nada.
export const PLAUSIBLE_DOMAIN = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN || "";

type Plausible = (event: string, opts?: { props?: Record<string, string> }) => void;

export function track(event: string, props?: Record<string, string>) {
  (window as unknown as { plausible?: Plausible }).plausible?.(event, props && { props });
}
