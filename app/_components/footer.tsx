const Footer = () => {
  return (
    <footer className="mt-24 border-t border-rule">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-8 text-caption text-muted-foreground sm:flex-row sm:justify-between md:px-8">
        <p>&copy; {new Date().getFullYear()} finance.ai</p>
        <p>
          Feito por{" "}
          <a
            href="https://www.linkedin.com/in/leticiamantovanisilva"
            target="_blank"
            rel="noopener noreferrer"
            className="text-foreground underline decoration-input underline-offset-4 transition-colors duration-quick hover:decoration-primary"
          >
            Leticia Mantovani
          </a>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
