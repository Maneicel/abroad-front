import '../../styles/normalize.css';
import '../../styles/base.css';
import '../../styles/news/News.css';

import NM_mainSB from "./layouts/NM_mainSB";
import NM_mainMB from "./layouts/NM_mainMB";
import Line from "../util/Line";
import { useEffect, useState } from 'react';
import axios from 'axios';

const decodeHTMLEntities = (str) => {
  if (!str) return '';
  const txt = document.createElement('textarea');
  txt.innerHTML = str;
  return txt.value;
};

const cleanText = (str) => {
  const decoded = decodeHTMLEntities(str);
  return decoded.replace(/<[^>]*>/g, '');
};

export default function NewsMain() {
  const [newsList, setNewsList] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('/news')
      .then(res => setNewsList(res.data))
      .catch(err => console.error('🛑 뉴스 API asdasddas호출 실패:', err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div style={{
        height: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        fontSize: '1.5rem',
        fontWeight: 'bold'
      }}>
        🔄 뉴스 정보를 불러오는 중입니다...
      </div>
    );
  }

  return (
    <div id="MainBox">
      {/* 대표 뉴스 카드 */}
      {newsList.length > 0 && (
        <a
          id="NM_mainLB"
          href={newsList[0].link}
          target="_blank"
          rel="noopener noreferrer"
        >
          <div id="NM_mainLB_L">
            <img className="NM_mainL_Img" src={newsList[0].imageUrl} alt="대표 이미지" />
          </div>
          <div id="NM_mainLB_R">
            <div id="NM_mainLB_RT">
              <div className="NM_mainLB_R_Title">{cleanText(newsList[0].title)}</div>
              <div className="NM_mainLB_R_Txt">{cleanText(newsList[0].description)}</div>
            </div>
            <div id="NM_mainLB_RB">
              <div className="NM_mainLB_R_Date">{newsList[0].pubDate?.slice(5, 16)}</div>
            </div>
          </div>
        </a>
      )}

      <Line />
      
      <div id="NM_mainMC">
        <span id="NM_mainMC_title">최근 소식</span>
        <div id="NM_mainMC_inner">
          {newsList.slice(1, 9).map((item, idx) => (
            <NM_mainMB
              key={idx}
              title={cleanText(item.title)}
              date={item.pubDate?.slice(5, 16)}
              from="출처"
              image={item.imageUrl}
              link={item.link}
            />
          ))}
        </div>
      </div>

      <Line />

      {/* <div style={{ height: "500px", display: "flex", alignItems: "center" }}>
        여기에 뭔가 끼워넣고 싶음
      </div> */}

      <div id="NM_mainSC">
        {newsList.slice(9, 15).map((item, idx) => (
          <NM_mainSB
            key={idx}
            title={cleanText(item.title)}
            description={cleanText(item.description)}
            date={item.pubDate?.slice(5, 16)}
            from="출처"
            image={item.imageUrl}
            link={item.link}
          />
        ))}
      </div>
    </div>
  );
}
