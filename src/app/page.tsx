import { Fragment } from "react";
import Image from "next/image";
import Navbar from "./components/Navbar";
import Tabs from "./components/Tabs";
import HeroPhotos from "./components/HeroPhotos";
import PhotoSlideshow from "./components/PhotoSlideshow";
import ExpandCard from "./components/ExpandCard";
import WorkCard from "./components/WorkCard";
import ExpandAwardCard from "./components/ExpandAwardCard";

/* ─── Icons ─── */
const IconMail = () => <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><rect x="2" y="4" width="20" height="16" rx="3" /><path d="M2 7l10 7 10-7" /></svg>;
const IconLinkedin = () => <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M19 3a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h14m-.5 15.5v-5.3a3.26 3.26 0 00-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 011.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 001.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 00-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" /></svg>;
const IconArrowUpRight = () => <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H7M17 7v10" /></svg>;
const IconPhone = () => <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6A19.79 19.79 0 012.12 4.18 2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.362 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.338 1.85.573 2.81.7A2 2 0 0122 16.92z" /></svg>;
const IconMapPin = () => <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" /><circle cx="12" cy="10" r="3" /></svg>;
const IconHeart = () => <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" /></svg>;

/* ─── Images ─── */
const IMG = {
  // Design Works
  refood: "/opt/works-refood.webp",
  besafe: "/opt/works-besafe.webp",
  tenagaku: "/opt/works-tenagaku.webp",
  edupath: "/opt/works-edupath.webp",
  meetra: "/opt/works-meetra.webp",
  beasiswaPadi: "/opt/works-beasiswa-padi.webp",
  greenmanager: "/opt/works-greenmanager.webp",
  moneyhoney: "/opt/works-moneyhoney.webp",
  lively: "/opt/works-lively.webp",
  beasigma: "/opt/works-beasigma.webp",
  ristekWS: "/opt/works-ristek-webservice.webp",
  pmbFasilkom: "/opt/works-pmb-fasilkom.webp",
  compfest17: "/opt/works-compfest17.webp",
  fleetManagement: "/opt/works-fleet-management.webp",
  speakroom: "/opt/works-speakroom.webp",
  productivate: "/opt/works-productivate.webp",
  ioc: "/opt/works-ioc.webp",
  atmaCordis: "/opt/works-atma-cordis.webp",
  compfest16: "/opt/works-compfest16.webp",
  infographics: "/opt/works-infographics.webp",
  // Experience / Career / Awards (placeholders kept from old portfolio)
  paragon1: "/opt/works-refood.webp",
  praisindo1: "/opt/praisindo.webp",
  workspace: "/opt/works-ristek-webservice.webp",
  projectHalcyon: "/opt/works-compfest17.webp",
  scholarship: "/opt/works-compfest16.webp",
  projectTemanRawat: "/opt/works-refood.webp",
  projectAgrify: "/opt/works-greenmanager.webp",
  projectBeSafe: "/opt/works-besafe.webp",
  projectWattWallet: "/opt/works-moneyhoney.webp",
};

/* ═══ Card ═══ */
type CardColor = "purple" | "green" | "pink" | "yellow" | "blue";
function Card({ children, color = "purple", className = "" }: { children: React.ReactNode; color?: CardColor; className?: string }) {
  return (
    <div className={`card card-${color} ${className}`}>
      {children}
    </div>
  );
}

/* ═══ Decorations ═══ */

function SectionTag({ children, color = "purple" }: { children: React.ReactNode; color?: CardColor }) {
  return (
    <div className="mb-4 inline-flex items-center gap-2">
      <span className={`badge badge-${color}`}>{children}</span>
    </div>
  );
}

/* ─── Data ─── */
const caseStudies = [
                  {
                    title: "Tuddy",
                    desc: "Tuddy is a VDOT-based mobile app that helps tuberculosis patients in Indonesia complete their 6-month treatment. Designed for GEMASTIK 2026 UX Design, it features video-verified medication intake, progress tracking, side-effect reporting, an AI assistant, and an anonymous patient community.",
                    tag: "Case Study · Competition",
                    badge: "badge-blue",
                    color: "blue",
                    img: "/opt/works-tuddy-hd.webp",
                    link: "https://drive.google.com/file/d/1oAOFF5os6y7RqlG03c5olm6ksD7c1YeE/view?usp=sharing",
                  },
                  {
                    title: "TraceBin",
                    desc: "TraceBin is a civic tech mobile app that helps people in Indonesia identify and dispose of hazardous household waste through camera scanning, drop point maps, pickup scheduling, and rewards. Designed for I/O Festival 2026 UI/UX Design by Universitas Tarumanagara.",
                    tag: "Case Study · Competition",
                    badge: "badge-yellow",
                    color: "yellow",
                    img: "/opt/works-tracebin-hd.webp",
                    link: "https://drive.google.com/file/d/1e73DQedOsuDIG1NgxEm-Ioq549lJn7TS/view?usp=sharing",
                  },
                  {
                    title: "TemanRawat",
                    desc: "TemanRawat is a mobile app that supports informal family caregivers in Indonesia who care for elderly or chronically ill relatives. Designed for the INFEST XI 2025 UI/UX Design competition by Universitas Syiah Kuala, it features caregiver community forums, consultations with experts, an AI-powered mood journal, and private chat to reduce isolation and prevent burnout.",
                    tag: "Case Study · Competition",
                    badge: "badge-green",
                    color: "green",
                    img: "/opt/works-temanrawat-hd.webp",
                    link: "https://drive.google.com/file/d/1rtbKO6J-hq2clBcyzPatLu3t4zQgdAN3/view?usp=sharing",
                  },
                  {
                    title: "ReFood",
                    desc: "ReFood is a mobile app that significantly reduces food waste in Indonesia by efficiently redistributing surplus food to those in need through a tech-driven, socially impactful, and user-centered solution, designed for UXVidia (UI/UX Competition at Arkavidia 9.0 ITB).",
                    tag: "Case Study · Competition",
                    badge: "badge-green",
                    color: "green",
                    img: IMG.refood,
                    link: "https://drive.google.com/file/d/1hQzvrzWPsDQ7PmJNOUW8m6SwqIvkS1eJ/view?usp=sharing",
                  },
                  {
                    title: "BeSafe",
                    desc: "BeSafe is a mobile app that enhances public safety in Indonesian urban areas by empowering citizens, accelerating emergency response, and fostering collaboration with authorities through smart, user-driven features—designed for the UI/UX Competition at I/O FESTIVAL 2025 UNTAR.",
                    tag: "Case Study · Competition",
                    badge: "badge-pink",
                    color: "pink",
                    img: IMG.besafe,
                    link: "https://drive.google.com/file/d/1PmnWH2sNfg3RAGshgwE9QlcTSKJD2CNc/view?usp=sharing",
                  },
                  {
                    title: "TenagaKu",
                    desc: "TenagaKu is a mobile app that connects informal workers and job seekers in Indonesia through a secure, transparent platform. Designed for the Human Computer Interaction course, it offers key features like job search, verification, messaging, reviews, and agreement management tailored to user needs.",
                    tag: "Case Study · Assignment",
                    badge: "badge-blue",
                    color: "blue",
                    img: IMG.tenagaku,
                    link: "https://drive.google.com/file/d/1Tr96M6cS9feVzhaRPtQzPpd0wZW-U02C/view?usp=sharing",
                  },
                  {
                    title: "EduPath",
                    desc: "EduPath is a mobile learning app that personalizes education through AI-powered paths, gamified challenges, and collaborative features—empowering students to stay motivated, track progress, and learn effectively anywhere. Designed for the UX Design Competition at HOLOGY 7.0 UB.",
                    tag: "Case Study · Competition",
                    badge: "badge-purple",
                    color: "purple",
                    img: IMG.edupath,
                    link: "https://drive.google.com/file/d/1NG8mtMwmHyNEh2uyFWm2wlI1_BDLpswF/view?usp=sharing",
                  },
                  {
                    title: "Meetra",
                    desc: "Meetra is a digital platform that empowers small businesses in Indonesia by expanding access to funding, networks, and business education, fostering inclusive and sustainable economic growth. Designed for the UI/UX Competition at INVENTION 2024 UNUD.",
                    tag: "Case Study · Competition",
                    badge: "badge-yellow",
                    color: "yellow",
                    img: IMG.meetra,
                    link: "https://drive.google.com/file/d/1qlLiyluzV4ikNF10qsMWv6nxnj-dYT4W/view?usp=sharing",
                  },
                  {
                    title: "BeasiswaPADI",
                    desc: "BeasiswaPADI is a scholarship management platform that streamlines provider registration, application submission, and recipient tracking at Universitas Ilmu Padi. Built to simplify manual processes, designed as an assignment for Member Recruitment Digital Product Design RISTEK 2024.",
                    tag: "Case Study · Assignment",
                    badge: "badge-green",
                    color: "green",
                    img: IMG.beasiswaPadi,
                    link: "https://drive.google.com/file/d/1Q9lGv-DR2uWcdH40DkxI88u_yRfbuyx_/view?usp=sharing",
                  },
                ];

const projects = [
                  {
                    title: "Agrify",
                    desc: "Agrify is an AI- and IoT-powered mobile app that helps Indonesian farmers reduce post-harvest losses through sensor-based crop grading, a marketplace, and partners who turn imperfect produce into new income. Designed for TECHFEST 2025 UI/UX Design Competition by BINUS University.",
                    tag: "Project · Competition",
                    badge: "badge-yellow",
                    color: "yellow",
                    img: "/opt/works-agrify-hd.webp",
                  },
                  {
                    title: "GreenManager",
                    desc: "GreenManager is a mobile app designed for the UI/UX Competition at UI DigiTalk 2024, utilizing AI and IoT to address greenhouse challenges through real-time monitoring, AI-driven automation for optimal growth, reduced resource use, predictive insights, and streamlined operations.",
                    tag: "Project · Competition",
                    badge: "badge-green",
                    color: "green",
                    img: IMG.greenmanager,
                  },
                  {
                    title: "MoneyHoney",
                    desc: "MoneyHoney is a mobile app designed for UI/UX Competition 2025 at UNSURYA that simplifies personal finance by integrating payment tools, budgeting, micro-investments, and customizable profiles to help users manage spending and build financial literacy through an intuitive experience.",
                    tag: "Project · Competition",
                    badge: "badge-purple",
                    color: "purple",
                    img: IMG.moneyhoney,
                  },
                  {
                    title: "Lively",
                    desc: "Lively is a mobile app for doctors to manage tasks, consultations, and documents, enabling them to input patient data, access learning, prescribe medication, manage documents, and communicate through chat. This project was designed as part of a contract-based collaboration.",
                    tag: "Project · Contract",
                    badge: "badge-pink",
                    color: "pink",
                    img: IMG.lively,
                  },
                  {
                    title: "Beasigma",
                    desc: "Beasigma is a website that streamlines scholarship discovery and registration by offering personalized filters, complete information, and intuitive features to help students find suitable opportunities — designed as an assignment for the Introduction to Software Security course.",
                    tag: "Project · Assignment",
                    badge: "badge-blue",
                    color: "blue",
                    img: IMG.beasigma,
                  },
                  {
                    title: "RISTEK Web Services",
                    desc: "RISTEK Web Services is a service proudly provided by RISTEK to help boost your digital presence through tailored website and mobile app development, offering customized solutions to enhance visibility, engagement, long-term digital success, and meaningful product experiences.",
                    tag: "Project · Organization",
                    badge: "badge-green",
                    color: "green",
                    img: IMG.ristekWS,
                  },
                  {
                    title: "PMB Fasilkom UI 2024",
                    desc: "PMB Fasilkom UI 2024 is a website designed to help new students adapt to campus life at Fasilkom UI. It introduces academic values and culture through events, leaderboards, assignments, and friend-adding via QR code to support smoother integration.",
                    tag: "Project · Organization",
                    badge: "badge-yellow",
                    color: "yellow",
                    img: IMG.pmbFasilkom,
                  },
                  {
                    title: "COMPFEST 17",
                    desc: "COMPFEST 17 is a website that empowers the public to explore, develop, and apply knowledge in information technology through impactful events like academies, competitions, and seminars—fostering awareness, collaboration, and innovation while preparing individuals to adapt to tech changes.",
                    tag: "Project · Organization",
                    badge: "badge-purple",
                    color: "purple",
                    img: IMG.compfest17,
                  },
                  {
                    title: "Fleet Management System",
                    desc: "Fleet Management System is a website designed as a contract project that prioritizes real-time vehicle tracking with status-based icons, followed by vehicle registration with validation, session logs including distance, fuel, geofence setup using polygon coordinates, and role management.",
                    tag: "Project · Contract",
                    badge: "badge-pink",
                    color: "pink",
                    img: IMG.fleetManagement,
                  },
                  {
                    title: "Speakroom",
                    desc: "Speakroom is a mobile app to build skills in presentations, speeches, MC, and interviews. With AI-powered feedback, community features, and structured learning, it helps users grow confidently in public speaking, designed for UI/UX Competition TECHFEST 2024 BINUS.",
                    tag: "Project · Competition",
                    badge: "badge-blue",
                    color: "blue",
                    img: IMG.speakroom,
                  },
                  {
                    title: "Productivate",
                    desc: "Productivate is a mobile app designed to help users manage tasks, track time, and stay on top of deadlines through to-do lists, calendar integration, and productivity reports — designed for UI/UX Competition 2024 GDSC UI, with a focus on daily workflow optimization.",
                    tag: "Project · Competition",
                    badge: "badge-yellow",
                    color: "yellow",
                    img: IMG.productivate,
                  },
                ];

const websites = [
                  {
                    title: "RISTEK Web Services",
                    desc: "RISTEK Web Services is a service proudly provided by RISTEK to help boost your digital presence through tailored website and mobile app development, offering customized solutions to enhance visibility, engagement, long-term digital success, and meaningful product experiences.",
                    tag: "Organization",
                    badge: "badge-green",
                    color: "green",
                    img: IMG.ristekWS,
                  },
                  {
                    title: "PMB Fasilkom UI 2024",
                    desc: "PMB Fasilkom UI 2024 is a website designed to help new students adapt to campus life at Fasilkom UI. It introduces academic values and culture through events, leaderboards, assignments, and friend-adding via QR code to support smoother integration.",
                    tag: "Organization",
                    badge: "badge-yellow",
                    color: "yellow",
                    img: IMG.pmbFasilkom,
                  },
                  {
                    title: "COMPFEST 17",
                    desc: "COMPFEST 17 is a website that empowers the public to explore, develop, and apply knowledge in information technology through impactful events like academies, competitions, and seminars—fostering awareness, collaboration, and innovation while preparing individuals to adapt to tech changes.",
                    tag: "Organization",
                    badge: "badge-purple",
                    color: "purple",
                    img: IMG.compfest17,
                  },
                  {
                    title: "Fleet Management System",
                    desc: "Fleet Management System is a website designed as a contract project that prioritizes real-time vehicle tracking with status-based icons, followed by vehicle registration with validation, session logs including distance, fuel, geofence setup using polygon coordinates, and role management.",
                    tag: "Contract",
                    badge: "badge-pink",
                    color: "pink",
                    img: IMG.fleetManagement,
                  },
                  {
                    title: "Beasigma",
                    desc: "Beasigma is a website that streamlines scholarship discovery and registration by offering personalized filters, complete information, and intuitive features to help students find suitable opportunities — designed as an assignment for the Introduction to Software Security course.",
                    tag: "Assignment",
                    badge: "badge-blue",
                    color: "blue",
                    img: IMG.beasigma,
                  },
                  {
                    title: "BeasiswaPADI",
                    desc: "BeasiswaPADI is a scholarship management platform that streamlines provider registration, application submission, and recipient tracking at Universitas Ilmu Padi. Built to simplify manual processes, designed as an assignment for Member Recruitment Digital Product Design RISTEK 2024.",
                    tag: "Assignment",
                    badge: "badge-green",
                    color: "green",
                    img: IMG.beasiswaPadi,
                  },
                ];

const mobileApps = [
                  {
                    title: "Tuddy",
                    desc: "Tuddy is a VDOT-based mobile app that helps tuberculosis patients in Indonesia complete their 6-month treatment. Designed for GEMASTIK 2026 UX Design, it features video-verified medication intake, progress tracking, side-effect reporting, an AI assistant, and an anonymous patient community.",
                    tag: "Case Study · Competition",
                    badge: "badge-blue",
                    color: "blue",
                    img: "/opt/works-tuddy-hd.webp",
                    link: "https://drive.google.com/file/d/1oAOFF5os6y7RqlG03c5olm6ksD7c1YeE/view?usp=sharing",
                  },
                  {
                    title: "TraceBin",
                    desc: "TraceBin is a civic tech mobile app that helps people in Indonesia identify and dispose of hazardous household waste through camera scanning, drop point maps, pickup scheduling, and rewards. Designed for I/O Festival 2026 UI/UX Design by Universitas Tarumanagara.",
                    tag: "Case Study · Competition",
                    badge: "badge-yellow",
                    color: "yellow",
                    img: "/opt/works-tracebin-hd.webp",
                    link: "https://drive.google.com/file/d/1e73DQedOsuDIG1NgxEm-Ioq549lJn7TS/view?usp=sharing",
                  },
                  {
                    title: "TemanRawat",
                    desc: "TemanRawat is a mobile app that supports informal family caregivers in Indonesia who care for elderly or chronically ill relatives. Designed for the INFEST XI 2025 UI/UX Design competition by Universitas Syiah Kuala, it features caregiver community forums, consultations with experts, an AI-powered mood journal, and private chat to reduce isolation and prevent burnout.",
                    tag: "Case Study · Competition",
                    badge: "badge-green",
                    color: "green",
                    img: "/opt/works-temanrawat-hd.webp",
                    link: "https://drive.google.com/file/d/1rtbKO6J-hq2clBcyzPatLu3t4zQgdAN3/view?usp=sharing",
                  },
                  {
                    title: "Agrify",
                    desc: "Agrify is an AI- and IoT-powered mobile app that helps Indonesian farmers reduce post-harvest losses through sensor-based crop grading, a marketplace, and partners who turn imperfect produce into new income. Designed for TECHFEST 2025 UI/UX Design Competition by BINUS University.",
                    tag: "Project · Competition",
                    badge: "badge-yellow",
                    color: "yellow",
                    img: "/opt/works-agrify-hd.webp",
                  },
                  {
                    title: "ReFood",
                    desc: "ReFood is a mobile app that significantly reduces food waste in Indonesia by efficiently redistributing surplus food to those in need through a tech-driven, socially impactful, and user-centered solution, designed for UXVidia (UI/UX Competition at Arkavidia 9.0 ITB).",
                    tag: "Case Study · Competition",
                    badge: "badge-green",
                    color: "green",
                    img: IMG.refood,
                    link: "https://drive.google.com/file/d/1hQzvrzWPsDQ7PmJNOUW8m6SwqIvkS1eJ/view?usp=sharing",
                  },
                  {
                    title: "BeSafe",
                    desc: "BeSafe is a mobile app that enhances public safety in Indonesian urban areas by empowering citizens, accelerating emergency response, and fostering collaboration with authorities through smart, user-driven features—designed for the UI/UX Competition at I/O FESTIVAL 2025 UNTAR.",
                    tag: "Case Study · Competition",
                    badge: "badge-pink",
                    color: "pink",
                    img: IMG.besafe,
                    link: "https://drive.google.com/file/d/1PmnWH2sNfg3RAGshgwE9QlcTSKJD2CNc/view?usp=sharing",
                  },
                  {
                    title: "GreenManager",
                    desc: "GreenManager is a mobile app designed for the UI/UX Competition at UI DigiTalk 2024, utilizing AI and IoT to address greenhouse challenges through real-time monitoring, AI-driven automation for optimal growth, reduced resource use, predictive insights, and streamlined operations.",
                    tag: "Project · Competition",
                    badge: "badge-purple",
                    color: "purple",
                    img: IMG.greenmanager,
                  },
                  {
                    title: "MoneyHoney",
                    desc: "MoneyHoney is a mobile app designed for UI/UX Competition 2025 at UNSURYA that simplifies personal finance by integrating payment tools, budgeting, micro-investments, and customizable profiles to help users manage spending and build financial literacy through an intuitive experience.",
                    tag: "Project · Competition",
                    badge: "badge-yellow",
                    color: "yellow",
                    img: IMG.moneyhoney,
                  },
                  {
                    title: "TenagaKu",
                    desc: "TenagaKu is a mobile app that connects informal workers and job seekers in Indonesia through a secure, transparent platform. Designed for the Human Computer Interaction course, it offers key features like job search, verification, messaging, reviews, and agreement management tailored to user needs.",
                    tag: "Case Study · Assignment",
                    badge: "badge-blue",
                    color: "blue",
                    img: IMG.tenagaku,
                    link: "https://drive.google.com/file/d/1Tr96M6cS9feVzhaRPtQzPpd0wZW-U02C/view?usp=sharing",
                  },
                  {
                    title: "EduPath",
                    desc: "EduPath is a mobile learning app that personalizes education through AI-powered paths, gamified challenges, and collaborative features—empowering students to stay motivated, track progress, and learn effectively anywhere. Designed for the UX Design Competition at HOLOGY 7.0 UB.",
                    tag: "Case Study · Competition",
                    badge: "badge-green",
                    color: "green",
                    img: IMG.edupath,
                    link: "https://drive.google.com/file/d/1NG8mtMwmHyNEh2uyFWm2wlI1_BDLpswF/view?usp=sharing",
                  },
                  {
                    title: "Lively",
                    desc: "Lively is a mobile app for doctors to manage tasks, consultations, and documents, enabling them to input patient data, access learning, prescribe medication, manage documents, and communicate through chat. This project was designed as part of a contract-based collaboration.",
                    tag: "Project · Contract",
                    badge: "badge-pink",
                    color: "pink",
                    img: IMG.lively,
                  },
                  {
                    title: "Speakroom",
                    desc: "Speakroom is a mobile app to build skills in presentations, speeches, MC, and interviews. With AI-powered feedback, community features, and structured learning, it helps users grow confidently in public speaking, designed for UI/UX Competition TECHFEST 2024 BINUS.",
                    tag: "Project · Competition",
                    badge: "badge-purple",
                    color: "purple",
                    img: IMG.speakroom,
                  },
                  {
                    title: "Productivate",
                    desc: "Productivate is a mobile app designed to help users manage tasks, track time, and stay on top of deadlines through to-do lists, calendar integration, and productivity reports — designed for UI/UX Competition 2024 GDSC UI, with a focus on daily workflow optimization.",
                    tag: "Project · Competition",
                    badge: "badge-yellow",
                    color: "yellow",
                    img: IMG.productivate,
                  },
                  {
                    title: "Meetra",
                    desc: "Meetra is a digital platform that empowers small businesses in Indonesia by expanding access to funding, networks, and business education, fostering inclusive and sustainable economic growth. Designed for the UI/UX Competition at INVENTION 2024 UNUD.",
                    tag: "Case Study · Competition",
                    badge: "badge-blue",
                    color: "blue",
                    img: IMG.meetra,
                    link: "https://drive.google.com/file/d/1qlLiyluzV4ikNF10qsMWv6nxnj-dYT4W/view?usp=sharing",
                  },
                ];

const graphics = [
                  {
                    title: "Studenia",
                    desc: "Studenia is an online tutoring platform in Indonesia that prepares students for state university admissions (UTBK SNBT), official service schools, and the Academic Ability Test (TKA), featuring live classes, 24/7 class recordings, e-books, try-outs, and mentorship, where I contributed as a contract-based Instagram Feed Designer.",
                    tag: "Graphic Design · Contract",
                    badge: "badge-pink",
                    color: "pink",
                    img: "/opt/works-studenia-hd.webp",
                  },
                  {
                    title: "Acsent",
                    desc: "Acsent is an AI-powered online test-prep platform for IELTS and TOEFL ITP by PT Acsent Lingua Global, featuring video lessons, AI-scored speaking and writing practice, mock tests, an AI tutor, and live tutoring classes, where I contributed as a contract-based Instagram Feed Designer.",
                    tag: "Graphic Design · Contract",
                    badge: "badge-purple",
                    color: "purple",
                    img: "/opt/works-acsent-hd.webp",
                  },
                  {
                    title: "IOC",
                    desc: "Indonesia Organizations Chamber (IOC) is part of Magna Partners, a platform that empowers youth-led organizations through leadership programs, partnerships, and stakeholder connections — where I serve as a Creative Associate, designing Instagram feeds, stories, and visual documents.",
                    tag: "Graphic Design · Organization",
                    badge: "badge-green",
                    color: "green",
                    img: IMG.ioc,
                  },
                  {
                    title: "Atma Cordis Systolic 2024",
                    desc: "Atma Cordis Systolic 2024 is a sports and arts competition organized by FKIK Universitas Atma Jaya, featuring branches such as badminton, basketball, futsal, band & vocal, fan art, modern dance, and Mobile Legends, where I contributed as a contract-based Instagram Feed Designer.",
                    tag: "Graphic Design · Contract",
                    badge: "badge-pink",
                    color: "pink",
                    img: IMG.atmaCordis,
                  },
                  {
                    title: "COMPFEST 16",
                    desc: "COMPFEST 16 is the biggest student-held IT event in Indonesia, empowering the public to explore and apply IT knowledge through academies, competitions, and seminars—fostering innovation and tech adaptability, where I served as PIC of Visual Design, handling feeds, stories, merchandise, and documents.",
                    tag: "Graphic Design · Organization",
                    badge: "badge-purple",
                    color: "purple",
                    img: IMG.compfest16,
                  },
                  {
                    title: "Infographics",
                    desc: "Infographics showcase my design work, created as part of various competitions I've participated in. Each piece reflects my ability to communicate complex information visually while adapting to different themes, audiences, and competition requirements.",
                    tag: "Graphic Design · Competition",
                    badge: "badge-yellow",
                    color: "yellow",
                    img: IMG.infographics,
                  },
                ];

const careerItems = [
                {
                  company: "PT Bank Jago Tbk (DKatalis)",
                  role: "Product Design Intern",
                  period: "Apr 2026 — Present",
                  color: "blue" as CardColor,
                  badgeColor: "badge-blue",
                  dotColor: "bg-blue",
                  img: "/opt/jago-2.webp",
                  imgFit: undefined as "contain" | undefined,
                  slideshow: [
                    "/opt/jago-2.webp",
                    "/opt/jago-1.webp",
                    "/opt/jago-3.webp",
                    "/opt/jago-4.webp",
                  ],
                  bullets: [
                    "Design UI/UX for PX, the internal HR platform used by Bank Jago and DKatalis employees, from user flows to high-fidelity screens and clickable prototypes used for design validation.",
                    "Design byOD, the organization chart and organizational-change feature, using framework thinking to set research questions and turn workshop findings into structured design decisions.",
                    "Maintain the PX Design System: standardize components, organize documentation, and refine files so design and engineering work from one consistent source.",
                    "Design configuration interfaces in the PX Web Portal that control mobile app settings, keeping the experience consistent across web and mobile.",
                  ],
                },
                {
                  company: "PT Paragon Technology",
                  role: "CX Designer Intern",
                  period: "Aug 2025 — Nov 2025",
                  color: "green" as CardColor,
                  badgeColor: "badge-green",
                  dotColor: "bg-green",
                  img: "/opt/paragon-1.webp",
                  imgFit: undefined as "contain" | undefined,
                  slideshow: [
                    "/opt/paragon-1.webp",
                    "/opt/paragon-2.webp",
                    "/opt/paragon-3.webp",
                  ],
                  bullets: [
                    "Supported end-to-end UI/UX design for multiple internal systems (DigiSO, DOTS, SFM), including flows, wireframes, and high-fidelity prototypes, improving usability and process clarity across operational tools.",
                    "Conducted UX research and developed complete research guidelines, enabling standardized UX measurement across teams.",
                    "Collaborated in CX discussions and qualitative reviews, synthesizing survey insights to inform design iterations and improvement roadmaps.",
                    "Ensured design consistency by organizing auto-layout structures, cleaning up complex flows, and applying standardized components across systems, resulting in cleaner files and smoother handoff for developers.",
                  ],
                },
                {
                  company: "PT Praisindo Teknologi",
                  role: "UI/UX Designer Intern",
                  period: "Sep 2024 — Jul 2025",
                  color: "pink" as CardColor,
                  badgeColor: "badge-pink",
                  dotColor: "bg-pink",
                  img: IMG.praisindo1,
                  imgFit: "contain" as const,
                  slideshow: undefined as string[] | undefined,
                  bullets: [
                    "Contributed to UI/UX design for banking products, including SMBC Bank and PHB Property Investment platforms, as well as the CRM system for BTN Prioritas, focusing on improving user experience, usability, and functionality.",
                    "Designed the design system for QNB Bank, focusing on visual consistency and optimal scalability.",
                    "Involved in the interface design for Praisindo's Wealth Management System, supporting investment portfolio management, and contributed to designing its centralized design system to streamline design processes and maintain consistency.",
                  ],
                },
              ];

const orgFeatured = [
                  {
                    title: "RISTEK Fasilkom UI",
                    role: "Director of Digital Product Design",
                    period: "Feb 2025 — Dec 2025",
                    desc: [
                      "Structured digital product design programs to align with SIG's strategic direction and innovation goals.",
                      "Managed coordination between internal SIGs and external partners to ensure seamless execution and impactful collaboration.",
                    ],
                    color: "green",
                    badgeColor: "badge-green",
                    img: "/opt/ristek-1.webp",
                    slideshow: [
                      "/opt/ristek-1.webp",
                      "/opt/ristek-2.webp",
                      "/opt/ristek-3.webp",
                      "/opt/ristek-4.webp",
                      "/opt/ristek-5.webp",
                      "/opt/ristek-6.webp",
                    ],
                  },
                  {
                    title: "COMPFEST 17",
                    role: "PIC of UI/UX",
                    period: "Jan 2025 — Nov 2025",
                    desc: [
                      "Spearheaded web user activity research and crafted key COMPFEST 17 platform prototypes, resulting in a significantly improved user experience.",
                      "Developed the Halcyon Design System and led a team of 9 designers, aligning closely with engineers to ensure consistent, scalable, and user-focused digital product delivery.",
                    ],
                    color: "purple",
                    badgeColor: "badge-purple",
                    img: "/opt/compfest17-1.webp",
                    slideshow: [
                      "/opt/compfest17-1.webp",
                      "/opt/compfest17-2.webp",
                      "/opt/compfest17-3.webp",
                    ],
                  },
                ];

const orgCompact = [
                    {
                      title: "IOC",
                      role: "Creative Associate",
                      period: "Sep 2024 — Feb 2025",
                      desc: [
                        "Designed all contents to align with IOC's brand and values.",
                        "Analyzed marketing content trends, particularly for student organizations, and applied insights to enhance design.",
                      ],
                      color: "green",
                      badgeColor: "badge-green",
                      img: "/opt/works-ioc.webp",
                      compact: true,
                    },
                    {
                      title: "BEM Fasilkom UI",
                      role: "UI/UX Designer",
                      period: "Jun 2024 — Feb 2025",
                      desc: [
                        "Responsible for UI/UX design of internal websites developed by BEM Fasilkom UI.",
                        "Oversaw the main website of BEM Fasilkom UI to ensure consistency and usability.",
                      ],
                      color: "blue",
                      badgeColor: "badge-blue",
                      img: "/opt/bem-1.webp",
                      compact: true,
                    },
                    {
                      title: "RISTEK Fasilkom UI",
                      role: "Member of Digital Product Design",
                      period: "Mar 2024 — Jan 2025",
                      desc: [
                        "Acknowledged as the Best Growth in the Digital Product Design team during Q2, showcasing outstanding skills and commitment.",
                        "Handled three external contract projects and three internal projects in collaboration with project managers and developers, contributing to both web and mobile app development.",
                      ],
                      color: "green",
                      badgeColor: "badge-green",
                      img: "/opt/ristek2-1.webp",
                      compact: true,
                    },
                    {
                      title: "Open House Fasilkom UI",
                      role: "Manager of Creative Development",
                      period: "May 2024 — Dec 2024",
                      desc: [
                        "Monitored and ensured the smooth operation of the Creative Development Department, including UI/UX, Visual Design, IT Development, and Documentation and Cinematography.",
                        "Made key decisions on requests, coordinated with all running divisions, and ensured the quality of all products met our standards.",
                      ],
                      color: "yellow",
                      badgeColor: "badge-yellow",
                      img: "/opt/openhouse-1.webp",
                      compact: true,
                    },
                    {
                      title: "COMPFEST 16",
                      role: "PIC of Visual Design",
                      period: "Dec 2023 — Dec 2024",
                      desc: [
                        "Conceptualized and finalized innovative visual concepts, enhancing COMPFEST 16's brand presence and engagement across digital platforms.",
                        "Led a team of 10 designers, designing publication and non-publication visual materials for COMPFEST 16's visual identity.",
                      ],
                      color: "pink",
                      badgeColor: "badge-pink",
                      img: "/opt/compfest16-1.webp",
                      compact: true,
                    },
                    {
                      title: "BETIS Fasilkom UI",
                      role: "UI/UX Designer",
                      period: "Jan 2024 — Mar 2024",
                      desc: [
                        "Created user-centric interface designs focused on usability, accessibility, and visual clarity.",
                        "Ensured a seamless and intuitive digital experience for BETIS participants through thoughtful interaction design.",
                      ],
                      color: "purple",
                      badgeColor: "badge-purple",
                      img: "/opt/betis-1.webp",
                      compact: true,
                    },
                  ];

const awardsTop = [
                  {
                    place: "1st",
                    comp: "UI/UX Design INFEST XI 2025",
                    organizer: "Universitas Syiah Kuala",
                    project: "TemanRawat",
                    color: "green",
                    desc: "Designed TemanRawat, a digital support ecosystem for caregivers, integrating community forums, expert consultation, AI-assisted journaling—empowering caregivers to reduce stress and navigate daily care challenges with confidence and psychological safety.",
                    img: "/opt/award-infest.webp",
                  },
                  {
                    place: "1st",
                    comp: "UI/UX Design Competition TECHFEST 2025",
                    organizer: "BINUS University",
                    project: "Agrify",
                    color: "purple",
                    desc: "Designed Agrify, an AI and IoT powered mobile app tackling 50% post-harvest loss by enabling real-time produce grading, waste-to-value integration, and data-driven farming—earning national recognition for its impact on sustainable agriculture.",
                    img: IMG.projectAgrify,
                    slideshow: [
                      "/opt/award-techfest-1.webp",
                      "/opt/award-techfest-2.webp",
                    ],
                  },
                  {
                    place: "1st",
                    comp: "UI/UX Design National Competition SILOGY EXPO 2025",
                    organizer: "Universitas Singaperbangsa Karawang",
                    project: "BeSafe",
                    color: "yellow",
                    desc: "Designed BeSafe, a community-based mobile app for real-time public safety through panic buttons, witness reporting, and data-driven security maps—winning 1st place nationally.",
                    img: "/opt/award-silogy.webp",
                  },
                ];

const awardsRest = [
                  {
                    place: "2nd",
                    comp: "UI/UX Design Portal 7 International Competition 2025",
                    organizer: "Institut Pertanian Bogor",
                    project: "WattWallet",
                    color: "blue",
                    desc: "Designed WattWallet, a mobile app that helps households cut electricity waste through real-time IoT monitoring, AI-based bill prediction, and reward-driven behavioral nudges—enabling users to lower costs while supporting sustainable energy use.",
                    img: "/opt/award-portal7-1.webp",
                    slideshow: [
                      "/opt/award-portal7-1.webp",
                      "/opt/award-portal7-2.webp",
                    ],
                  },
                  {
                    place: "1st Runner Up",
                    comp: "Google Developer Groups on Campus Universitas Indonesia Hackathon 2025",
                    organizer: "GDG on Campus Universitas Indonesia",
                    project: "BinaGuru",
                    color: "green",
                    desc: "Led the user interface design for BinaGuru, an AI-powered platform developed during a hackathon to support teachers in remote regions through low-connectivity, automated training, and collaborative learning—helping the team secure 1st Runner Up nationally.",
                    img: "/opt/award-hackathon-1.webp",
                    slideshow: [
                      "/opt/award-hackathon-1.webp",
                      "/opt/award-hackathon-2.webp",
                    ],
                  },
                  {
                    place: "2nd",
                    comp: "UI/UX Mini Competition 2024 Google Developer Student Club Universitas Indonesia",
                    organizer: "GDSC Universitas Indonesia",
                    project: "Productivate",
                    color: "purple",
                    desc: "Designed Productivate, a task management app with calendar integration and productivity tracking that enhances daily planning and time efficiency—earning 2nd place nationally.",
                    img: IMG.productivate,
                    slideshow: ["/opt/award-gdsc-ui.webp"],
                  },
                ];

type WorkItem = React.ComponentProps<typeof WorkCard>;
const featured = ["Tuddy", "TraceBin", "TemanRawat", "Beasigma", "Fleet Management System", "IOC"].map(
  (t) => [...caseStudies, ...projects, ...graphics].find((p) => p.title === t)!
);

/* Newest first (by end date, then start date). */
const orgOrder = [
  "Feb 2025 — Dec 2025",
  "Jan 2025 — Nov 2025",
  "Sep 2024 — Feb 2025",
  "Jun 2024 — Feb 2025",
  "Mar 2024 — Jan 2025",
  "May 2024 — Dec 2024",
  "Dec 2023 — Dec 2024",
  "Jan 2024 — Mar 2024",
];
const orgSorted = orgOrder.map(
  (p) => [...orgFeatured, ...orgCompact].find((o) => o.period === p)!
);

/* Newest first. The Bakti BCA scholarship card is rendered after index 3. */
const awardOrder = ["TemanRawat", "WattWallet", "Agrify", "BinaGuru", "BeSafe", "Productivate"];
const awardsSorted = awardOrder.map(
  (p) => [...awardsTop, ...awardsRest].find((a) => a.project === p)!
);

/* One tag colour per kind of work: website = blue, mobile = yellow, graphic = coral */
const websiteTitles = new Set(websites.map((w) => w.title));
const graphicTitles = new Set(graphics.map((g) => g.title));
function kindOf(title: string) {
  if (websiteTitles.has(title)) return { badge: "badge-blue", color: "blue" };
  if (graphicTitles.has(title)) return { badge: "badge-pink", color: "pink" };
  return { badge: "badge-green", color: "green" };
}

function WorkGrid({ items }: { items: WorkItem[] }) {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {items.map((p) => (
        <WorkCard key={p.title} {...p} {...kindOf(p.title)} />
      ))}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════ */
export default function Home() {
  return (
    <div
      className="relative min-h-screen bg-background"
      style={{ fontFamily: "var(--font-jakarta)" }}
    >
      <Navbar />

      {/* ━━━ HERO ━━━ */}
      <section id="hero" className="relative overflow-hidden px-6 pt-24 pb-10">
        <div className="mx-auto max-w-5xl">
          <div className="mx-auto mb-5 flex w-fit items-center gap-2 rounded border border-line bg-white px-3 py-1.5 text-xs font-semibold text-text-secondary">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-blue" />
            </span>
            Open for Internship &amp; Opportunities
          </div>
          <h1
            className="mx-auto mb-4 max-w-3xl text-center font-extrabold leading-[1.08] text-foreground"
            style={{ fontSize: "clamp(34px, 6vw, 64px)", letterSpacing: "-0.03em" }}
          >
            Aileen Josephine Halim
          </h1>
          <p className="mx-auto mb-10 max-w-[540px] text-center text-sm leading-relaxed text-text-secondary md:text-[15px]">
            A{" "}
            <span className="font-semibold text-foreground">UI/UX designer</span>{" "}
            and{" "}
            <span className="font-semibold text-foreground">
              Information Systems student at Universitas Indonesia
            </span>
            , passionate about crafting intuitive digital products that solve
            real-world problems.
          </p>

          {/* Photo composition */}
          <div className="relative">
            <HeroPhotos />
          </div>

          {/* CTA row */}
          <div className="relative mt-12 flex flex-wrap items-center justify-center gap-2">
            <a
              href="https://drive.google.com/file/d/1PLbH62u2pYge5vUQxi_zfxW_NfLU8gWQ/view"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary flex items-center gap-2 text-sm"
            >
              My Resume <IconArrowUpRight />
            </a>
            <a href="#contact" className="btn-outline flex items-center gap-2 text-sm">
              Contact Me
            </a>
            <a
              href="#projects"
              aria-label="Scroll down"
              className="absolute right-0 hidden h-9 w-9 items-center justify-center rounded border border-[var(--line-strong)] text-foreground transition-colors hover:border-blue hover:bg-blue-soft md:flex"
            >
              <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 5v14M5 12l7 7 7-7" /></svg>
            </a>
          </div>
        </div>
      </section>

      {/* ━━━ WORKS ━━━ */}
      <section id="projects" className="relative px-6 py-12">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-2 text-2xl font-extrabold text-foreground md:text-3xl">
            Design works.
          </h2>
          <p className="mb-6 text-sm text-text-secondary md:text-base">
            End-to-end product thinking and visual execution.
          </p>

          <Tabs
            tabs={[
              "Featured",
              "Case Studies",
              "Projects",
              "Website",
              "Mobile App",
              "Graphic Design",
            ]}
            extraAction={
              <a
                href="https://drive.google.com/file/d/1u2DaQrLNqHahChN8bGh4IOtGJaWK4roL/view"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline inline-flex items-center leading-normal !px-4 !py-2 !text-[13px] !rounded"
              >
                <span className="inline-flex items-center gap-2">
                  View Detailed Portfolio{" "}
                  <img
                    src="/ArrowSquareOut.svg"
                    alt=""
                    className="h-4 w-4 -translate-y-px"
                  />
                </span>
              </a>
            }
          >
            <WorkGrid items={featured} />
            <WorkGrid items={caseStudies} />
            <WorkGrid items={projects} />
            <WorkGrid items={websites} />
            <WorkGrid items={mobileApps} />
            <WorkGrid items={graphics} />
          </Tabs>
        </div>
      </section>

      {/* ━━━ EXPERIENCES ━━━ */}
      <section id="experience" className="relative px-6 py-12">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-2 text-2xl font-extrabold text-foreground md:text-3xl">
            My journey.
          </h2>
          <p className="mb-2 text-sm text-text-secondary md:text-base">
            Where I&apos;ve been, what I&apos;ve learned, and how I&apos;ve grown.
          </p>

          <div className="mt-6">
            <Tabs tabs={["Career", "Education", "Organization", "Awards"]}>
            {/* Career */}
            <div className="space-y-4">
              {careerItems.map((item) => (
                <Card key={item.company} color="blue">
                  <div className="grid md:grid-cols-[240px_1fr]">
                    <div className="relative min-h-[180px] self-stretch overflow-hidden bg-blue-soft">
                      {item.slideshow ? (
                        <PhotoSlideshow
                          photos={item.slideshow}
                          interval={3000}
                          alt={item.company}
                          minHeight="100%"
                        />
                      ) : (
                        <Image
                          src={item.img}
                          alt={item.company}
                          fill
                          className={
                            item.imgFit === "contain"
                              ? "object-contain"
                              : "object-cover"
                          }
                        />
                      )}
                    </div>
                    <div className="p-5">
                      <span className="badge badge-blue">{item.period}</span>
                      <h3 className="mt-2 text-base font-bold text-foreground">
                        {item.company}
                      </h3>
                      <p className="mt-0.5 text-[13px] font-semibold text-text-secondary">
                        {item.role}
                      </p>
                      <ul className="mt-2 space-y-1.5 text-[13px] leading-relaxed text-text-secondary">
                        {item.bullets.map((b, i) => (
                          <li key={i} className="flex gap-2">
                            <span
                              className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-blue"
                            />
                            {b}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            {/* Education */}
            <Card color="blue">
              <div className="grid md:grid-cols-[240px_1fr]">
                <div className="relative min-h-[200px] self-stretch overflow-hidden bg-blue-soft">
                  <PhotoSlideshow
                    photos={[
                      "/opt/ui-1.webp",
                      "/opt/ui-2.webp",
                      "/opt/ui-3.webp",
                      "/opt/ui-4.webp",
                      "/opt/ui-5.webp",
                      "/opt/ui-6.webp",
                      "/opt/ui-7.webp",
                      "/opt/ui-8.webp",
                      "/opt/ui-9.webp",
                    ]}
                    interval={3000}
                    alt="Universitas Indonesia"
                    minHeight="100%"
                  />
                </div>
                <div className="p-5">
                  <span className="badge badge-blue">2023 — 2027</span>
                  <div className="mt-2 flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded border border-line bg-white">
                      <Image
                        src="/logo-ui.png"
                        alt="Universitas Indonesia"
                        width={28}
                        height={28}
                        className="object-contain"
                      />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-foreground">
                        Universitas Indonesia
                      </h3>
                      <p className="text-[13px] font-semibold text-text-secondary">
                        Bachelor of Information Systems
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center gap-2 text-[13px] text-text-muted">
                    cGPA:
                    <strong className="rounded bg-sun-soft px-2 py-0.5 text-sun-dark">
                      3.91 / 4.00
                    </strong>
                  </div>

                  <ul className="mt-3 text-[13px] leading-relaxed text-text-secondary">
                    <li className="flex gap-2">
                      <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-blue" />
                      Served as a Teaching Assistant for Human Computer
                      Interaction (HCI), Calculus 1, Discrete Mathematics 2, and
                      Human Resource Information System courses.
                    </li>
                  </ul>

                  <div className="mt-4 flex flex-wrap gap-1.5 border-t border-line pt-4">
                    {[
                      "HCI",
                      "Platform-Based Programming",
                      "Project Management",
                      "Business and Technical Communication",
                      "Business Management",
                      "Principles of Information Systems",
                    ].map((c) => (
                      <span
                        key={c}
                        className="rounded border border-line px-2 py-1 text-[11px] font-medium text-text-secondary"
                      >
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Card>

            {/* Organization */}
            <div className="space-y-4">
              {orgSorted.map((item) => (
                <ExpandCard key={item.period} {...item} />
              ))}
            </div>

            {/* Awards */}
            <div className="space-y-4">
              <Card color="blue">
                <div className="grid md:grid-cols-[240px_1fr]">
                  <div className="relative min-h-[170px] self-stretch overflow-hidden bg-blue-soft md:min-h-[200px]">
                    <PhotoSlideshow
                      photos={[
                        "/opt/astra-1.webp",
                        "/opt/astra-2.webp",
                        "/opt/astra-3.webp",
                        "/opt/astra-4.webp",
                      ]}
                      positions={["50% 40%", "50% 75%", "50% 50%", "50% 50%"]}
                      interval={3000}
                      alt="Astra1st 2026 Scholarship"
                      minHeight="100%"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="text-lg font-bold text-foreground">
                      Astra1st 2026 Scholarship Awardee
                    </h3>
                    <p className="mt-1 text-[13px] font-bold text-text-secondary">
                      PT Astra International Tbk
                    </p>
                    <hr className="my-3 border-t border-line" />
                    <p className="text-[13px] leading-relaxed text-text-secondary">
                      Selected as 1 of 33 awardees nationwide from 10,000+
                      applicants (~0.33% acceptance rate) and built AMDC Pocket,
                      a digital library for Astra Motor Development Center, as
                      UI/UX designer and front-end developer.
                    </p>
                  </div>
                </div>
              </Card>
              {awardsSorted.map((a, i) => (
                <Fragment key={a.comp}>
                  <ExpandAwardCard {...a} />
                  {i === 3 && (
                    <Card color="pink">
                      <div className="grid md:grid-cols-[240px_1fr]">
                        <div className="relative min-h-[170px] self-stretch overflow-hidden bg-blue-soft md:min-h-[200px]">
                          <Image
                            src="/opt/bakti-bca.webp"
                            alt="Bakti BCA Scholarship"
                            fill
                            sizes="240px"
                            className="object-cover"
                          />
                        </div>
                        <div className="p-5">
                          <h3 className="text-lg font-bold text-foreground">
                            Bakti BCA Scholarship Awardee
                          </h3>
                          <p className="mt-1 text-[13px] font-bold text-text-secondary">
                            PT Bank Central Asia Tbk
                          </p>
                          <hr className="my-3 border-t border-line" />
                          <p className="text-[13px] leading-relaxed text-text-secondary">
                            Awarded a merit-based scholarship for academic
                            excellence, leadership potential, and active
                            contribution to student communities after a rigorous
                            selection process involving interviews and document
                            screening.
                          </p>
                        </div>
                      </div>
                    </Card>
                  )}
                </Fragment>
              ))}
            </div>
            </Tabs>
          </div>
        </div>
      </section>

      {/* ━━━ CONTACT ━━━ */}
      <section
        id="contact"
        className="relative mx-auto max-w-[67rem] px-6 pt-12 pb-16"
      >
        <div className="card card-blue">
          <div className="grid grid-cols-1 md:grid-cols-[1.15fr_1fr]">
            <div className="relative flex flex-col justify-between gap-10 overflow-hidden bg-blue p-8 md:p-10">
              <div>
                <h2 className="mb-3 text-2xl font-extrabold leading-tight tracking-tight text-white md:text-4xl">
                  Let&apos;s create something amazing together.
                </h2>
                <p className="max-w-sm text-sm leading-relaxed text-white/90 md:text-base">
                  Always open to new opportunities, collaborations, and design
                  conversations.
                </p>
              </div>
              <div className="flex gap-1.5" aria-hidden="true">
                <span className="h-1.5 w-10 rounded-full bg-white" />
                <span className="h-1.5 w-6 rounded-full bg-sun" />
                <span className="h-1.5 w-3 rounded-full bg-coral" />
              </div>
            </div>

            <div className="flex flex-col justify-center gap-3 p-6 md:p-8">
              {[
                {
                  label: "Email",
                  value: "aileenjeha@gmail.com",
                  href: "mailto:aileenjeha@gmail.com",
                  icon: <IconMail />,
                  external: false,
                },
                {
                  label: "LinkedIn",
                  value: "linkedin.com/in/aileen-josephine-halim/",
                  href: "https://www.linkedin.com/in/aileen-josephine-halim/",
                  icon: <IconLinkedin />,
                  external: true,
                },
              ].map((c) => (
                <a
                  key={c.label}
                  href={c.href}
                  {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group flex items-center gap-4 rounded-md border border-line px-4 py-4 transition-colors duration-200 hover:border-blue hover:bg-blue-soft"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded bg-blue-soft text-blue-dark transition-colors group-hover:bg-blue group-hover:text-white">
                    {c.icon}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold uppercase tracking-wider text-text-muted">
                      {c.label}
                    </p>
                    <p className="truncate text-sm font-semibold text-foreground">
                      {c.value}
                    </p>
                  </div>
                  <span className="text-text-muted transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-blue-dark">
                    <IconArrowUpRight />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ━━━ FOOTER ━━━ */}
      <footer className="border-t border-line">
        <div className="mx-auto max-w-[67rem] px-6 pt-8 pb-8">
          {/* Top row — branding left, socials right */}
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-full border border-line overflow-hidden flex-shrink-0">
                <img
                  src="/opt/foto-1.webp"
                  alt="Aileen"
                  className="h-full w-full object-cover scale-[2]"
                  style={{ objectPosition: "20% 1%" }}
                />
              </div>
              <div>
                <p
                  className="text-base font-bold text-foreground"
                  style={{ fontFamily: "var(--font-jakarta)" }}
                >
                  Aileen Josephine Halim
                </p>
                <p className="text-xs text-text-secondary">UI/UX Designer</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <a
                href="mailto:aileenjeha@gmail.com"
                className="flex h-10 w-10 items-center justify-center rounded border border-[var(--line-strong)] text-foreground transition-colors duration-200 hover:border-blue hover:bg-blue-soft hover:text-blue-dark"
                aria-label="Email"
              >
                <IconMail />
              </a>
              <a
                href="https://www.linkedin.com/in/aileen-josephine-halim/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded border border-[var(--line-strong)] text-foreground transition-colors duration-200 hover:border-blue hover:bg-blue-soft hover:text-blue-dark"
                aria-label="LinkedIn"
              >
                <IconLinkedin />
              </a>
            </div>
          </div>

          {/* Bottom row — nav links */}
          <div className="pt-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="flex items-center gap-6">
              {[
                { label: "Works", href: "#projects" },
                { label: "Experience", href: "#experience" },
                { label: "Contact", href: "#contact" },
              ].map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  className="text-sm text-text-muted transition-colors hover:text-blue-dark"
                  style={{ fontFamily: "var(--font-jakarta)" }}
                >
                  {l.label}
                </a>
              ))}
            </div>
            <p
              className="text-sm text-text-muted"
              style={{ fontFamily: "var(--font-jakarta)" }}
            >
              &copy; 2026 Aileen Josephine Halim
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
