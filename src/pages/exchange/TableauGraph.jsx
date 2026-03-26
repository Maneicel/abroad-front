import { useEffect, useRef } from 'react';

export default function TableauGraph({ currencyCode }) {
  const containerRef = useRef(null);

  useEffect(() => {
    if (!currencyCode) return;

    // 기존 시각화 제거
    containerRef.current.innerHTML = '';

    // Tableau object 삽입
    const objectEl = document.createElement('object');
    objectEl.className = 'tableauViz';
    objectEl.style.width = '100%';
    objectEl.style.height = '500px';

    const params = {
      'host_url': 'https%3A%2F%2Fpublic.tableau.com%2F',
      'embed_code_version': '3',
      'site_root': '',
      'name': `_17515184080120/${currencyCode}`,
      'tabs': 'no',
      'toolbar': 'yes',
      'static_image': `https://public.tableau.com/static/images/_1/_17515184080120/${currencyCode}/1.png`,
      'language': 'ko-KR'
    };

    Object.entries(params).forEach(([k, v]) => {
      const param = document.createElement('param');
      param.setAttribute('name', k);
      param.setAttribute('value', v);
      objectEl.appendChild(param);
    });

    containerRef.current.appendChild(objectEl);

    // 스크립트 로드
    const script = document.createElement('script');
    script.src = 'https://public.tableau.com/javascripts/api/viz_v1.js';
    script.async = true;
    document.body.appendChild(script);

    return () => {
      // 정리: script 중복 방지
      document.body.removeChild(script);
    };
  }, [currencyCode]);

  return <div id="viz" ref={containerRef} />;
}
