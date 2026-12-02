interface SkeletonProps {
  count?: number;
}

export function Skeleton({ count = 1 }: SkeletonProps) {
  return (
    <>
      {Array.from({ length: count }, (_, index) => (
        <div key={index} className="skeleton" aria-hidden="true" />
      ))}
    </>
  );
}
