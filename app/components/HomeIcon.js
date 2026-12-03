// 집 모양 그림입니다. 폴더와 같은 판(120×96)과 같은 색을 써서 줄에 나란히 놓입니다. 직접 그린 것입니다(12-03).
export default function HomeIcon({ className = "folder-svg" }) {
  return (
    <svg className={className} viewBox="0 0 120 96" aria-hidden="true" focusable="false">
      <path className="folder-back" d="M60 6 110 44a4 4 0 0 1-2.4 7.2H12.4A4 4 0 0 1 10 44Z" />
      <path className="folder-front" d="M22 46h76v40a6 6 0 0 1-6 6H28a6 6 0 0 1-6-6Z" />
      <rect className="folder-paper" x="50" y="62" width="20" height="30" rx="2" />
    </svg>
  );
}
