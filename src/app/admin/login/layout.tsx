// Admin login uses its own full-page layout without the sidebar
export default function LoginLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
