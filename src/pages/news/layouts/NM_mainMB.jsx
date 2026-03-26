import '../../../styles/news/News.css';

export default function NM_mainMB({ title, date, from, image, link }) {
  return (
    <a href={link} id="NM_mainMB" target="_blank" rel="noopener noreferrer">
      <div className="NM_mainMB_imgB">
        <img className="NM_mainMB_img" src={image} alt="썸네일" />
      </div>

      <div>
        <div className="NM_mainMB_T ellipsis">{title}</div>
        <div className="NM_mainMB_B">
          <div className="NM_mainMB_B_Date">{date}</div>
        </div>
      </div>
    </a>
  );
}
