import clsx from "clsx";

export default function Avatar({ className }) {
  return (
    <div className={clsx(className)}>
      <img
        src="/abel-emmanuel.jpg"
        alt="Abel Emmanuel's profile picture."
        className={clsx("rounded-full object-cover", className)}
        width={400}
        height={400}
      />
    </div>
  );
}
