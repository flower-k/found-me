import Provider from "./provider";
import "./globals.css";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <body>
        <Provider>
          {children}
        </Provider>
      </body>
    </html>
  );
}