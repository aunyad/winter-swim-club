export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <p className="site-footer__brand">Winter Swim Club</p>
        <p className="site-footer__note">
          Venue listings are sample data for this demo. Always check with a venue before you
          travel.
        </p>
        <p className="site-footer__copy">© {new Date().getFullYear()} Winter Swim Club</p>
      </div>
    </footer>
  );
}
