// 폴더 그림입니다. 직접 그린 것이라 출처 표시가 필요 없습니다(12-03).
// 홈 · 페이지 끝 폴더 · 모바일 아래 탭이 함께 씁니다. 마우스를 올리면 앞판이 젖혀집니다(CSS).
export default function Folder({ className = "folder-svg" }) {
  return (
    <svg className={className} viewBox="0 0 120 96" aria-hidden="true" focusable="false">
      <path className="folder-back" d="M4 12a6 6 0 0 1 6-6h30l10 10h60a6 6 0 0 1 6 6v64a6 6 0 0 1-6 6H10a6 6 0 0 1-6-6Z" />
      <rect className="folder-paper" x="16" y="22" width="88" height="56" rx="3" />
      <path className="folder-front" d="M4 34a6 6 0 0 1 6-6h100a6 6 0 0 1 6 6v52a6 6 0 0 1-6 6H10a6 6 0 0 1-6-6Z" />
    </svg>
  );
}
