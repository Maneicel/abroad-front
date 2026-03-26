import Line from "../../util/Line";

export default function SM_mainSB({ title, date, link, thumbnail }) {
    return (
        <>
            <Line />
            <a
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                id="SM_mainSB"
                style={{ textDecoration: 'none', color: 'inherit' }}
            >
                <div className="SM_mainSB_imgB">
                    <img className="SM_mainSB_img" src={thumbnail} alt="썸네일" />
                </div>

                <div id="SM_mainSB_inner">
                    <div className="SM_mainSB_T">
                        <div className="SM_mainSB_T_Title">{title}</div>
                    </div>
                    <div className="SM_mainSB_B">
                        <div className="SM_mainSB_B_Date">{date}</div>
                    </div>
                </div>
            </a>
        </>
    );
}
