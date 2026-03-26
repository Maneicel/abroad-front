export default function SM_mainMB({ title, date, link, thumbnail }) {
    return (
        <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            id="SM_mainMB"
            style={{ textDecoration: 'none', color: 'inherit' }}
        >
            <div className="SM_mainMB_imgB">
                <img className="SM_mainMB_img" src={thumbnail} alt="썸네일" />
            </div>

            <div>
                <div className="SM_mainMB_T">{title}</div>
                <div className="SM_mainMB_B">
                    <div className="SM_mainMB_B_Date">{date}</div>
                </div>
            </div>
        </a>
    );
}
