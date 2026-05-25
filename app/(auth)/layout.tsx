// Auth screens don't show the bottom nav — override pb-20 from root layout
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return <div className="!pb-0">{children}</div>;
}
