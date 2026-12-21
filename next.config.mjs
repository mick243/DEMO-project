/** @type {import('next').NextConfig} */
const nextConfig = {
  // 교육은 12-21 부터 기술 스택과 한 페이지에 있습니다. 예전 주소로 들어오면 그 페이지의 교육 위치로 보냅니다.
  async redirects() {
    return [{ source: "/education", destination: "/skills#education", permanent: true }];
  },
};
export default nextConfig;
