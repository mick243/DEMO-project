"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Folder from "./Folder";
import { navItems, nextFoldersTitle } from "../data/portfolioData";

// 페이지 끝, 푸터 바로 위의 폴더 줄입니다. 지금 보고 있는 페이지는 빼고 나머지만 둡니다(12-03).
export default function NextFolders() {
  const pathname = usePathname();
  const rest = navItems.filter((n) => !(pathname === n.href || pathname.startsWith(n.href + "/")));
  return (
    <nav className="next-folders" aria-label={nextFoldersTitle}>
      <div className="container">
        <p className="next-folders-title">{nextFoldersTitle}</p>
        <div className="next-folders-list">
          {rest.map((n) => (
            <Link key={n.href} href={n.href} className="folder-link">
              <Folder />
              <span className="folder-name">{n.label}</span>
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
