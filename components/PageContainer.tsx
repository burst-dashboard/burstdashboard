export function PageContainer({ children }: { children: React.ReactNode }) {
  return <main className="p-6 max-w-[1600px] mx-auto w-full">{children}</main>;
}
