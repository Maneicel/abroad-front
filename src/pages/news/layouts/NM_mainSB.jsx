import Line from "../../util/Line";

export default function NM_mainSB({ title, date, from, image, description, link }) {
  return (
    <>
      <Line />
      <a href={link} id="NM_mainSB" target="_blank" rel="noopener noreferrer">
        <div className="NM_mainSB_imgB">
          <img className="NM_mainSB_img" src={image} alt="썸네일" />
        </div>

        <div id="NM_mainSB_inner">
          <div className="NM_mainSB_T">
            <div className="NM_mainSB_T_Title ellipsis">{title}</div>
            <div className="NM_mainSB_T_Txt">{description}</div>
          </div>
          <div className="NM_mainSB_B">
            <div className="NM_mainSB_B_Date">{date}</div>
          </div>
        </div>
      </a>
    </>
  );
}
