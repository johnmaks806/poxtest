import "./globals.css";

export const metadata = {
  title: "泡泡爪宠物洗护店",
  description: "社区宠物洗护、修剪、护理与预约服务。",
};

export default function RootLayout({ children }) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
