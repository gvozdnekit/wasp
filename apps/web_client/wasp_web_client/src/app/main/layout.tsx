import { RootLayout } from "@/layouts";

export default function MainLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <RootLayout>
        {children}
    </RootLayout>
  );
}