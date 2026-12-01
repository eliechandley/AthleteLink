import React from "react";
import "./Footer.css";
import TwitterIcon from '@mui/icons-material/Twitter';
import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';

export function Footer() {

    const currentYear = new Date().getFullYear()

    return (
        <footer>
            <div className="main_container">
                <div className="footer_header">
                    <h1 className="bolded">AthleteLink</h1>
                </div>
                <div className="brand_container">
                    <div className="brand_info">
                        <h4 className="bolded">
                            Terms
                        </h4>
                        <ul className="link_list">
                            <li><a>Privacy</a></li>
                            <li><a>Terms of Use</a></li>
                            <li><a>About</a></li>
                        </ul>
                    </div>
                    <div className="brand_info_2">
                        <h4 className="bolded">
                            Support
                        </h4>
                        <ul className="link_list">
                            <li><a>Help</a></li>
                            <li><a>Contact</a></li>
                        </ul>
                    </div>
                    <div className="brand_info_3">
                        <h4 className="bolded">
                            Company
                        </h4>
                        <ul className="link_list">
                            <li><a>About</a></li>
                            <li><a>Activities</a></li>
                            <li><a>Social Work</a></li>
                        </ul>
                    </div>
                    <div className="brand_info_4">
                        <h4 className="bolded">Follow us</h4>
                        <ul className="link_list_1">
                            <li><span><TwitterIcon /></span></li>
                            <li><span><FacebookIcon /></span></li>
                            <li><span><InstagramIcon /></span></li>
                        </ul>
                    </div>
                </div>
                <div className="copyright_info">
                    <p>©{currentYear} AthleteLink</p>
                </div>
            </div>
        </footer>
    )
}