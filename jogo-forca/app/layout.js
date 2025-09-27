export const metadata = {
  title: "Portfólio | Jogo da Forca",
  description: "Demonstração de JS com React/Next",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}
