import Folder from "./Folder";

// 홈 칸의 그림입니다. 지금은 폴더 그림을 그대로 씁니다(12-03).
// 홈 전용 그림이 생기면 이 파일만 바꾸면 됩니다 — 아래 탭과 페이지 끝 폴더 줄이 함께 이 파일을 씁니다.
export default function HomeIcon({ className = "folder-svg" }) {
  return <Folder className={className} />;
}
