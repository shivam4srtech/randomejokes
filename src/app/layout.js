import './globals.css'

export const metadata = {
  title: "Random Jokes",
  description: "Random jokes from some API",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
