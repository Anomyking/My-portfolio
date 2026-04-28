function aboutMe() {

    return (
        <>  
            <div className="aboutContainer">
                <div className="About col1">
                    <h2>About me?</h2>
                    
                    <div className="Hello">
                        <h3 className="hello-title">Hello!</h3>
                        <div className="hello-info">
                            <h4 className="name">I'm Aiensley Ngao</h4>
                            <p className="title">Developer</p>
                        </div>
                    </div>

                    <p className="description">
                        I'm a multidisciplinary creative with over 4 years of experience in web development, graphic design, motion design, 3D modeling, and video editing. Working as a freelancer, I've partnered with clients worldwide to craft engaging visuals and build digital experiences that stand out.
                    </p>
                    
                    <div className="Contact">
                        <h3>Contact</h3>
                        <div className="contact-item">
                            <span className="contact-label">Email:</span>
                            <span className="contact-value">aienseyshield@gmail.com</span>
                        </div>
                        <div className="contact-item">
                            <span className="contact-label">Whasapp:</span>
                            <span className="contact-value">+254 7455 55844</span>
                        </div>
                        <div className="contact-item">
                            <span className="contact-label">LinkedIn:</span>
                            <span className="contact-value">Aienseyshield</span>
                        </div>
                    </div>
                </div>


                <div className="About col2">
                    <h3>Education</h3>
                    <div className="Edu">
                        <div className="date">2023-2025</div>
                        <div className="details">
                            <p className="school">Zetech University</p>
                            <p className="degree">DIPLOMA in Computer Science</p>
                            <p className="location">Nairobi, Kenya</p>
                        </div>
                    </div>

                    <h3>Experience</h3>
                    <div className="Experience">
                        <div className="date">Nov/2025-<br/>Jan/2026</div>
                        <div className="details">
                            <p className="company">Sphynx Agency</p>
                            <p className="role">Web design</p>
                            <p className="remote">|| remote</p>
                        </div>
                    </div>
                    <div className="Experience">
                        <div className="date">April/2025-<br/>Sep/2025</div>
                        <div className="details">
                            <p className="company">Ndovu Cement llc</p>
                            <p className="role">Fullstack Web dev</p>
                            <p className="remote">|| remote</p>
                        </div>
                    </div>

                    <h3>Languages</h3>
                    <div className="Lang">
                        <div className="lang-item">
                            <span className="lang-name">English</span>
                            <span className="lang-level">Fluent</span>
                        </div>
                        <div className="lang-item">
                            <span className="lang-name">Swahili</span>
                            <span className="lang-level">Native</span>
                        </div>
                    </div>
                </div>


                <div className="About col3">
                    <h3>Softwares</h3>
                    <div className="softwareImages">
                        <img src="/wordpress.png" alt="wordpress" />
                        <img src="/framer.png" alt="framer" />
                        <img src="/figma.png" alt="figma" />
                        <img src="/capcut.png" alt="capcut" />
                        <img src="/blender.png" alt="blender" />
                        <img src="/canva.png" alt="canva" />
                    </div>
                    <div className="kali-container">
                        <img src="/kali.png" alt="kali" className="kali-img" />
                    </div>
                    
                    <h3 className="ai-tools-title">AI Tools</h3>
                    <div className="AiTools">
                        <span>ChatGPT</span>
                        <span>Claude Code</span>
                        <span>OpenClaw</span>
                    </div>
                </div>
            </div>
        </>
    );

}
export default aboutMe;