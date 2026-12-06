export function BrandLockup({ light = false }: { light?: boolean }) {
  return <img className="brand-lockup" src={light ? "/brand/plyaz-lockup-light.png" : "/brand/plyaz-lockup-dark.png"} width={810} height={180} alt="PLYAZ" />;
}
