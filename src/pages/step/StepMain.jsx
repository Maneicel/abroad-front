import { useEffect } from "react";
import '../../styles/step/step.css';

export default function StepMain() {
    useEffect(() => {
        const divElement = document.getElementById("viz1752122915994");
        const vizElement = divElement?.getElementsByTagName("object")[0];
        if (!vizElement) return;


        vizElement.style.width = "100%";
        vizElement.style.height = "100%";

        const scriptElement = document.createElement("script");
        scriptElement.src = "https://public.tableau.com/javascripts/api/viz_v1.js";
        vizElement.parentNode.insertBefore(scriptElement, vizElement);
    }, []);

    return (
        <div className="travel-risk-page">
            <header className="header">
                <div id="MainBox">
                    <div className="logo">원하는 국가를 클릭해보세요!</div>
                </div>
            </header>

            <div id="MainBox">
                <div className="tableauWrapper">
                    <div className="tableauPlaceholder" id="viz1752122915994">
                        <noscript>
                            <a href="#">
                                <img alt="대시보드 1" src="https://public.tableau.com/static/images/_1/_17520366685300/1_1/1_rss.png" style={{ border: "none" }} />
                            </a>
                        </noscript>
                        <object className="tableauViz">
                            <param name="host_url" value="https%3A%2F%2Fpublic.tableau.com%2F" />
                            <param name="embed_code_version" value="3" />
                            <param name="site_root" value="" />
                            <param name="name" value="_17520366685300/1_1" />
                            <param name="tabs" value="no" />
                            <param name="toolbar" value="yes" />
                            <param name="static_image" value="https://public.tableau.com/static/images/_1/_17520366685300/1_1/1.png" />
                            <param name="animate_transition" value="yes" />
                            <param name="display_static_image" value="yes" />
                            <param name="display_spinner" value="yes" />
                            <param name="display_overlay" value="yes" />
                            <param name="display_count" value="yes" />
                            <param name="language" value="ko-KR" />
                        </object>
                    </div>
                </div>
            </div>

            <footer className="footer"></footer>
        </div>
    );
}
