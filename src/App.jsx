import { StrictMode } from "react";
import "./App.css";

const socialMedia = [
  {
    icon: "fa-instagram",
    href: "https://instagram.com/fajaar.rmdhn",
  },
  {
    icon: "fa-facebook",
    href: "https://facebook.com/manfajaramadhan",
  },
  {
    icon: "fa-twitter",
    href: "https://twitter.com/manfajaramadhan",
  },
  {
    icon: "fa-github",
    href: "https://github.com/manfajaramadhan",
  },
  {
    icon: "fa-linkedin",
    href: "https://linkedin.com/in/manfajaramadhan",
  },
];

function App() {
  return (
    <>
      <div className="card">
        <div className="top">
          <Header />
          <Identity />
        </div>
        <div className="bottom">
          <Biodata />
          <Highlight />
        </div>
      </div>
      <div className="desc">
        <br />
        <br />
        <p>Created by @manfajaamadhan</p>
      </div>
    </>
  );
}

function SocialButton({ icon }) {
  return (
    <button>
      <i className={`fa-brands ${icon}`}></i>
    </button>
  );
}

function Header() {
  const middleIndex = Math.floor(socialMedia.length / 2);
  const socialLeft = socialMedia.slice(0, middleIndex);
  const socialRight = socialMedia.slice(middleIndex);

  return (
    <>
      <div className="social-buttons">
        {socialLeft.map((data) => (
          <SocialButton icon={data.icon} link={data.href} />
        ))}
      </div>
      <div className="social-buttons right">
        {socialRight.map((data) => (
          <SocialButton icon={data.icon} link={data.href} />
        ))}
      </div>
    </>
  );
}

function Identity() {
  return (
    <div className="text">
      <div className="name-wrapper">
        <div className="name">Muhammad Fajar Ramadhan</div>
      </div>
      <div className="title2">IT Programmer at Nusantara Sakti Group</div>
    </div>
  );
}

function Biodata() {
  return (
    <div className="desc">
      <p>
        Hello, I'm Muhammad Fajar Ramadhan, a passionate IT Fullstack Developer
        with a Bachelor's degree in Computer Science from UNIKOM. I have
        experience in fullstack programmer, and I'm always eager to learn new
        technologies and improve my skills.
      </p>
    </div>
  );
}

function Badge({ text }) {
  return <div className="height">{text}</div>;
}

function Highlight() {
  return (
    <div className="buttons">
      <Badge text="🌔 FrontEnd" />
      <Badge text="🌔 BackEnd" />
      <Badge text="🌔 Database" />
    </div>
  );
}

function CreatedBy() {
  return (
    <div className="desc">
      <p>Created by Muhammad Fajar Ramadhan</p>
    </div>
  );
}

export default App;
