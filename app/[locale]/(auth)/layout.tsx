// Route group: no "(auth)" in the URL, and its own centred layout.
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex justify-center py-10">
      <div className="w-full max-w-md rounded-2xl border border-line bg-surface p-8">{children}</div>
    </div>
  );
}
