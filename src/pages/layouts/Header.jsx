import '../../styles/layouts/HF.css';
import '../../styles/normalize.css';
import '../../styles/base.css';
import { Link, useLocation } from 'react-router-dom';
import Line from '../util/Line';

export default function Header() {
    const location = useLocation();

    const getActiveClass = (pathRegex) => pathRegex.test(location.pathname) ? 'HeadSmallTitle active' : 'HeadSmallTitle';

    return (
        <div id="MainBox">
            <div id="HeadBox">
                <div className="HeadBoxL">
                    <div id="HeadLogo">Abroad</div>

                    <div id="HeadSmallTitleBox">
                        <Link to="/" className={getActiveClass(/^\/(news)?$/)}>여행신문</Link>
                        <Link to="/exchange" className={getActiveClass(/^\/exchange/)}>환율정보</Link>
                        <Link to="/safety" className={getActiveClass(/^\/safety/)}>안전영상</Link>
                        <Link to="/step" className={getActiveClass(/^\/step/)}>여행가이드</Link>
                    </div>
                </div>

                {/* <div id="SearchBox" className="HeadBoxR">
                    <input type="text" placeholder="임시 검색창" />
                    <button>
                        <img src="img/layout/search.svg" alt="검색" />
                    </button>
                </div> */}
            </div>
        </div>
    );
}
