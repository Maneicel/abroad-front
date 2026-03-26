import '../../styles/step/step.css';
import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import Line from '../util/Line';
import ReactMarkdown from 'react-markdown';
import NM_mainMB from '../news/layouts/NM_mainMB';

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

export default function StepTest() {
    const [searchParams] = useSearchParams();
    const country = searchParams.get("country") || "";
    const [newsList, setNewsList] = useState([]);
    const [loading, setLoading] = useState(false);
    const [plag, setPlag] = useState("");
    const [alarmLevel, setAlarmLevel] = useState("");

    const [responses, setResponses] = useState({
        "안전": "",
        "건강": "",
        "법": "",
        "연락처": ""
    });

    useEffect(() => {
        const divElement = document.getElementById('viz1752374739812');
        const vizElement = divElement?.getElementsByTagName('object')[0];
        if (!vizElement) return;
    
        const scriptElement = document.createElement('script');
        scriptElement.src = 'https://public.tableau.com/javascripts/api/viz_v1.js';
        scriptElement.onload = () => {
            if (!window.tableau || !country) return;
    
            const vizUrl = 'https://public.tableau.com/views/_17520366685300/1_1';
            const viz = new window.tableau.Viz(vizElement, vizUrl, {
                width: divElement.offsetWidth + 'px',
                height: (divElement.offsetWidth * 0.5) + 'px',
                hideTabs: true,
                hideToolbar: false,
                onFirstInteractive: () => {
                    try {
                        const sheet = viz.getWorkbook().getActiveSheet();
                        if (sheet.getWorksheets) {
                            const dashboard = sheet.getWorksheets().get("대시보드 1");
                            if (dashboard) {
                                dashboard.applyFilterAsync("국가명", country, "REPLACE");
                            }
                        }
                    } catch (err) {
                        console.error('Tableau 필터 적용 오류:', err);
                    }
                }
            });
        };
        vizElement.parentNode.insertBefore(scriptElement, vizElement);
    }, [country]);

    const generatePromptFromData = (countryName, apiData, part) => `
# 사용자
- ${countryName} 여행 시 반드시 알아야 하는 ${part} 정보를 알려줘.
- 신뢰할 수 있고 자세하게 설명해줘.

# 너
- http://43.202.4.30/search?country=${countryName} 의 데이터를 바탕으로 관련 데이터를 참고해서, ${part} 정보를 알려줘.
- 데이터가 불충분하다고 여겨질 경우, 인터넷 서칭을 통한 정보 수급도 가능.
- 다만, ${countryName} 관련 데이터가 없다는 것을 이유로 ${countryName} 여행이 '안전하다'고 판단해서는 안됨.
- 내용 양식에 참고할만한 사이트는 다음과 같다. 정보 제공 양식에만 참고하고, 정보 내용을 참고하는 것은 지양할 것.
- https://travel.gc.ca/destinations/russia
- https://www.smartraveller.gov.au/destinations/europe/greece
- https://www.0404.go.kr/dev/country_view.mofa?idx=150&hash=&chkvalue=no2&stext=&group_idx=6&alert_level=0

# 작성 스타일 안내
- 각 항목은 보기 좋게 **문단 단위**로 구분해주세요.
- **줄바꿈(\\n\\n)**을 적절히 사용하여 읽기 편하게 구성해주세요.

## ${part}
`.trim();

    const fetchPartData = async (countryName, apiData, part) => {
        const prompt = generatePromptFromData(countryName, apiData, part);
        const res = await fetch("https://api.openai.com/v1/chat/completions", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer`,            },
            body: JSON.stringify({
                model: "gpt-4",
                messages: [{ role: "user", content: prompt }],
            }),
        });

        if (!res.ok) {
            const errorText = await res.text();
            throw new Error(`OpenAI 요청 실패: ${errorText}`);
        }

        const data = await res.json();
        return data.choices[0].message.content;
    };

    const handleSubmit = async () => {
        setLoading(true);
        setResponses({ "안전": "", "건강": "", "법": "", "연락처": "" });
        setAlarmLevel("");
        setPlag("");
        setNewsList([]);

        try {
            const res = await fetch(`http://43.202.4.30/search?country=${encodeURIComponent(country)}`);
            if (!res.ok) throw new Error("국가 정보를 불러오지 못했습니다.");
            const apiData = await res.json();

            const plagUrl = apiData?.countryFlagClient?.response?.body?.items?.item?.[0]?.download_url;
            setPlag(plagUrl || "");

            const alarmLvl = apiData?.travelAlarmServiceClient?.response?.body?.items?.item?.[0]?.alarm_lvl;
            setAlarmLevel(alarmLvl || "");

            const news = apiData?.naverNewsClient || [];
            setNewsList(news.slice(0, 4));

            const parts = ["안전", "건강", "법", "연락처"];
            for (const part of parts) {
                const data = await fetchPartData(country, apiData, part);
                setResponses(prev => ({ ...prev, [part]: data }));
            }
        } catch (error) {
            console.error(error.message);
        } finally {
            setLoading(false);
        }
    };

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
                🔄 데이터를 불러오는 중입니다...
            </div>
        );
    }

    return (
        <div id="MainBox">
            <div id="StepTopContainer">
                <div className="StepTopLeft">
                    <div className="StepTopLeftTitleBox">
                        {plag && <img className="StepTopLeftPlag" src={plag} alt="국기 이미지" />}
                        <div className="StepTopLeftTitle">{country}</div>
                    </div>

                    <div className="StepTopLeftList">
                        <div className="StepTopLeftListTitle">{country}은(는) 지금...</div>
                        {alarmLevel && (
                            <div className="StepTopLeftAlarm">
                                여행 위험 단계: <strong>{alarmLevel}단계</strong><br />
                                숫자가 높아질수록 위험한 곳이에요!
                            </div>
                        )}
                    </div>
                </div>
                <div className="StepTopRight">
                    {/* <div className='tableauPlaceholder' id='viz1752374739812' style={{ position: 'relative' }}>
                        <noscript>
                            <a href='#'>
                                <img alt='대시보드 1' src='https://public.tableau.com/static/images/_1/_17520366685300/1_1/1_rss.png' style={{ border: 'none' }} />
                            </a>
                        </noscript>
                        <object className='tableauViz' style={{ display: 'none' }}>
                            <param name='host_url' value='https%3A%2F%2Fpublic.tableau.com%2F' />
                            <param name='embed_code_version' value='3' />
                            <param name='site_root' value='' />
                            <param name='name' value='_17520366685300/1_1' />
                            <param name='tabs' value='no' />
                            <param name='toolbar' value='yes' />
                            <param name='static_image' value='https://public.tableau.com/static/images/_1/_17520366685300/1_1/1.png' />
                            <param name='animate_transition' value='yes' />
                            <param name='display_static_image' value='yes' />
                            <param name='display_spinner' value='yes' />
                            <param name='display_overlay' value='yes' />
                            <param name='display_count' value='yes' />
                            <param name='language' value='ko-KR' />
                        </object>
                    </div> */}
                </div>
            </div>

            <Line />

            {["안전", "건강", "법", "연락처"].map((part) => (
                <div key={part} className='StepTitleBox'>
                    <span className='StepTitle'>{part}</span>
                    <div className='StepContent'>
                        <ReactMarkdown>{responses[part]}</ReactMarkdown>
                    </div>
                    <Line />
                </div>
            ))}

            {newsList.length > 0 && (
                <div id="NM_mainMC">
                    <span id="NM_mainMC_title">{country} 최근 소식</span>
                    <div id="NM_mainMC_inner">
                        {newsList.map((item, idx) => (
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
            )}
        </div>
    );
}
