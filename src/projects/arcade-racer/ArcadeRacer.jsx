import '../../css/Common.css';
import styles from './arcade-racer.module.css';

import UpdateFeed from '../../components/UpdateFeed';

import Background from '../../media/arcade-racer.jpg';
import Menu from '../../media/arcade-racer-menu.jpg';

function ArcadeRacer() {
    return (
        <div className={styles.arcadeRacer}>
            <img className="background fade-bottom" src={Background} alt="" style={{ height: "70vh" }} />
            <div className="half-width">
                <div className={styles.logoContainer} style={{ paddingTop: "20vh" }}>
                    <h1>Arcade Racer</h1>
                    <h3>
                        A rally and folkrace game about scrap cars. Tow wrecks home, take them
                        apart and race what you own, against friends on the same screen or online.
                        The game is in development.
                    </h3>
                </div>

                <h1 className="section-header">The Salvage Loop</h1>
                <div className={styles.descriptionGrid}>
                    <div>
                        <h2>Tow</h2>
                        <p>
                            Wrecks lie out in the fields. Back up to one, hook the rope
                            and drag it home over the hills with your pickup.
                        </p>
                    </div>
                    <div>
                        <h2>Take Apart</h2>
                        <p>
                            The engine, the tyres and the chassis are separate choices.
                            Keep them for your own cars, or sell them to pay for repairs.
                        </p>
                    </div>
                    <div>
                        <h2>Race</h2>
                        <p>
                            Race three laps in a car you built. Racing wears it down,
                            and with two or more cars the winner takes them all.
                        </p>
                    </div>
                </div>

                <div className={styles.phones}>
                    <img src={Menu} alt="The menu, where a pickup drives between the buttons" />
                    <div>
                        <h2>Your Phone Is the Controller</h2>
                        <p>
                            Up to eight players share one screen, each with a car and a view of their own.
                            Scan the QR code on the game screen and the controller opens in the phone's
                            browser, with nothing to install. Even the menu is driven: park on a button and honk.
                        </p>
                        <a className={styles.controllerButton} href={`${process.env.PUBLIC_URL}/play/arcade-racer/controller/`}>
                            Open Phone Controller
                        </a>
                    </div>
                </div>

                <UpdateFeed filter="arcade-racer" />
            </div>
        </div>
    );
}

export default ArcadeRacer;
