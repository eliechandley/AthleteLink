import React from "react";
import headerImage from "./bac1.jpg";
import group from "../components/assets/group.png";
import location from "../components/assets/location.png";
import planning from "../components/assets/planning.png";
import playing from "../components/assets/playing1.jpg";
import maleahtlete from "../components/assets/bac1.jpg";
import "./Home.css";

const Home = () => {
    return (
        <>
            <div className="section_1">
                <div className="pic_box">
                    <div className="background_opacity">
                        <div className="after_background_opacity">
                            <div className="info_section_1">
                                <h1>Find Your Game. Meet Your People. Play More.</h1>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="section_2">
                <div className="first_box">
                    <img src={planning} />
                    <h4>Plan Your Game</h4>
                    <p>Create a pickup game, choose your sport, and set a date and time that works for you. Leave the organizing to us.</p>
                </div>
                <div className="second_box">
                    <img src={location} />
                    <h4>Find Your Spot</h4>
                    <p>Discover pickup games happening near you or choose your favorite local spot to host your next game.</p>
                </div>
                <div className="third_box">
                    <img src={group} />
                    <h4>Connect and Play</h4>
                    <p>Join games, meet new players, and connect with a community that shares your passion for sports.</p>
                </div>
            </div>
            <div className="section_3">
                <div className="pic_section_3">
                    <img className="playing" style={{ height: 500, width: 500 }} src={playing} alt={playing} />
                </div>
                <div className="info_section_3">
                    <div>
                        <h3>Less time planning, more time playing. Getting a pickup game together has never been easier.</h3>
                    </div>
                    <div>
                        <h3>Whether you're looking for a casual game or some friendly competition, discover local games that fit your schedule and get in on the action.</h3>
                    </div>

                </div>
            </div>
            <div className="section_4">
                <div className="info_section_4">
                    <div>
                        <h3>Great games bring people together. Build connections on and off the court with players in your community.</h3>
                    </div>
                    <div>
                        <h3>From first-time players to seasoned athletes, everyone has a place in the game. Create a game, join the action, and make every play count.</h3>
                    </div>
                </div>
                <div className="pic_section_4">
                    <img className="male_atheletes" style={{ height: 500, width: 500 }} src={maleahtlete} alt={maleahtlete} />
                </div>
            </div>
        </>
    )
};

export default Home