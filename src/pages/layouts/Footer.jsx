import '../../styles/layouts/HF.css';
import '../../styles/normalize.css';
import '../../styles/base.css';
import Line from '../util/Line';
import { Link } from 'react-router-dom';

export default function Footer() {
    return (
        <div id="FootBox">
            <div id="MainBox">
                <div id="FootBoxTop">
                    <div id="FootBoxTopLeft">
                        <div className='FootBoxTopTxt'>이용 약관</div>|
                        <div className='FootBoxTopTxt'>쿠키 정책</div>|
                        <div className='FootBoxTopTxt'>리소스 출처</div>
                    </div>

                    <div id="FootBoxTopLeft">
                        <Link to="/" className='FootBoxTopTxt'>여행신문</Link>|
                        <Link to="/exchange" className='HeadSmallTitle'>환율정보</Link>|
                        <Link to="/safety" className='HeadSmallTitle'>안전영상</Link>|
                        <Link to="/step" className='HeadSmallTitle'>여행가이드</Link>
                    </div>
                </div>

                <Line style={{ backgroundColor: 'rgb(170, 170, 170)' }} />
                <div id="FootBoxBottom">
                    <div id="FootLogo">Abroad</div>
                    <div id="FootTxtBox">
                        <div id="FootTxt">경기도 성남시 중원구 광명로 377</div>
                        <div id="FootTxt">대표 연락처 010-9362-6554 | kimseungmin.dev@gmail.com</div>
                        <div id="FootTxt">활용 기술 React | SpringBoot | Iframe | Tableau | Open ai api | Rest API | Erdcloud | Miro | Discord | Git</div>
                    </div>
                </div>
            </div>
        </div>
    )
}