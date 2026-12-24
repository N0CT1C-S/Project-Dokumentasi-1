export function Skeleton() {
  return (
    <div className="skeleton-stack" aria-hidden="true">
      <div className="skeleton-line wide" />
      <div className="skeleton-line mid" />
      <div className="skeleton-line full" />
      <div className="skeleton-line full" />
      <div className="skeleton-block" />
      <div className="skeleton-line mid" />
      <div className="skeleton-line full" />
    </div>
  );
}
