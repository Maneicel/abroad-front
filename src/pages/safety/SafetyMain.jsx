import '../../styles/normalize.css';
import '../../styles/base.css';
import '../../styles/Safety.css';

import { useEffect, useState } from 'react';
import axios from 'axios';

import Line from "../util/Line";
import SM_mainMB from './layouts/SM_mainMB';
import SM_mainSB from './layouts/SM_mainSB';

export default function SafetyMain() {
    const [videos, setVideos] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        axios.get('/safetyvideo')
            .then(res => {
                console.log("API 응답 데이터:", res.data);
                setVideos(res.data);  
            })
            .catch(err => {
                console.error('API 호출 실패:', err);
            })
            .finally(() => {
                setLoading(false); 
            });
    }, []);

    const formatDate = (isoDate) => {
        if (!isoDate) return "";
        const date = new Date(isoDate);
        return date.toLocaleDateString('ko-KR');
    };

    const mainVideo = videos.length > 0 ? videos[0] : null;
    const otherVideos = videos.length > 1 ? videos.slice(1) : [];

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
                🔄 영상 정보를 불러오는 중입니다...
            </div>
        );
    }

    return (
        <div id="MainBox">
            {mainVideo && (
                <a href={mainVideo.videoUrl} id="SM_mainLB" target="_blank" rel="noopener noreferrer">
                    <div id="SM_mainLB_L">
                        <img
                            className="SM_mainL_Img"
                            src={mainVideo.thumbnailUrl}
                            alt="대표 썸네일"
                        />
                    </div>
                    <div id="SM_mainLB_R">
                        <div id="SM_mainLB_RT">
                            <div className="SM_mainLB_R_Title">{mainVideo.title}</div>
                        </div>
                        <div id="SM_mainLB_RB">
                            <div className="SM_mainLB_R_Date">{formatDate(mainVideo.publishedAt)}</div>
                        </div>
                    </div>
                </a>
            )}

            <Line />

            <div id="SM_mainMC">
                <span id="SM_mainMC_title">다른 영상도 확인해보세요!</span>
                <div id="SM_mainMC_inner">
                    {otherVideos.slice(0, 8).map((video, idx) => (
                        <SM_mainMB
                            key={idx}
                            title={video.title}
                            date={formatDate(video.publishedAt)}
                            link={video.videoUrl}
                            thumbnail={video.thumbnailUrl}
                        />
                    ))}
                </div>
            </div>

            <Line />

            <div>
                <img id="SM_Benner" src="/img/benner.png"/>
            </div>

            <div id="SM_mainSC">
                {otherVideos.slice(8, 14).map((video, idx) => (
                    <SM_mainSB
                        key={idx}
                        title={video.title}
                        date={formatDate(video.publishedAt)}
                        link={video.videoUrl}
                        thumbnail={video.thumbnailUrl}
                    />
                ))}
            </div>
        </div>
    );
}
