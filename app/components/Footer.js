import { footerCredit } from "../data/portfolioData";
import NextFolders from "./NextFolders";

export default function Footer() {
  return (
    <>
    <NextFolders />
    <footer className="footer">
      <div className="container" style={{ display: "flex", justifyContent: "space-between", width: "100%", flexWrap: "wrap", gap: 12 }}>
        <span>© {new Date().getFullYear()} 강정민</span>
        <a className="footer-credit" href={footerCredit.href} target="_blank" rel="noopener noreferrer">{footerCredit.text}</a>
        <a href="#">맨 위로</a>
      </div>
    </footer>
    </>
  );
}
