// Skills Section Logo's
import htmlLogo from './assets/tech_logo/html.png';
import cssLogo from './assets/tech_logo/css.png';
import sassLogo from './assets/tech_logo/sass.png';
import javascriptLogo from './assets/tech_logo/javascript.png';
import reactjsLogo from './assets/tech_logo/reactjs.png';
import angularLogo from './assets/tech_logo/angular.png';
import reduxLogo from './assets/tech_logo/redux.png';
import nextjsLogo from './assets/tech_logo/nextjs.png';
import tailwindcssLogo from './assets/tech_logo/tailwindcss.png';
import gsapLogo from './assets/tech_logo/gsap.png';
import materialuiLogo from './assets/tech_logo/materialui.png';
import bootstrapLogo from './assets/tech_logo/bootstrap.png';
import springbootLogo from './assets/tech_logo/springboot.png';
import nodejsLogo from './assets/tech_logo/nodejs.png';
import expressjsLogo from './assets/tech_logo/express.png';
import mysqlLogo from './assets/tech_logo/mysql.png';
import mongodbLogo from './assets/tech_logo/mongodb.png';
import firebaseLogo from './assets/tech_logo/firebase.png';
import cLogo from './assets/tech_logo/c.png';
import cppLogo from './assets/tech_logo/cpp.png';
import javaLogo from './assets/tech_logo/java.png';
import pythonLogo from './assets/tech_logo/python.png';
import typescriptLogo from './assets/tech_logo/typescript.png';
import gitLogo from './assets/tech_logo/git.png';
import githubLogo from './assets/tech_logo/github.png';
import vscodeLogo from './assets/tech_logo/vscode.png';
import postmanLogo from './assets/tech_logo/postman.png';
import mcLogo from './assets/tech_logo/mc.png';
import figmaLogo from './assets/tech_logo/figma.png';
import netlifyLogo from './assets/tech_logo/netlify.png';
import vercelLogo from './assets/tech_logo/vercel.png';
import postgreLogo from './assets/tech_logo/postgre.png';
import csharpLogo from './assets/tech_logo/csharp.png';

// Experience Section Logo's
import webverseLogo from './assets/company_logo/webverse_logo.png';
import agcLogo from './assets/company_logo/agc_logo.png';
import newtonschoolLogo from './assets/company_logo/newtonschool_logo.png';

// Education Section Logo's
import pmec from './assets/education_logo/pmec.png';
import svcs from './assets/education_logo/svcs.png';
import mps from './assets/education_logo/mps.png';
// Project Section Logo's

import chatly from './assets/work_logo/chatly.png';
import hostel  from './assets/work_logo/hostel.png';
import shop  from './assets/work_logo/shop.png';


export const SkillsInfo = [
  {
    title: 'Frontend',
    skills: [
      { name: 'HTML', logo: htmlLogo },
      { name: 'CSS', logo: cssLogo },
      { name: 'SASS', logo: sassLogo },
      { name: 'JavaScript', logo: javascriptLogo },
      { name: 'React JS', logo: reactjsLogo },
      
      
      { name: 'Next JS', logo: nextjsLogo },
      { name: 'Tailwind CSS', logo: tailwindcssLogo },
     
      { name: 'Material UI', logo: materialuiLogo },
      { name: 'Bootstrap', logo: bootstrapLogo },
    ],
  },
  {
    title: 'Backend',
    skills: [
      
      { name: 'Node JS', logo: nodejsLogo },
      { name: 'Express JS', logo: expressjsLogo },
      { name: 'MySQL', logo: mysqlLogo },
      { name: 'MongoDB', logo: mongodbLogo },
      { name: 'Firebase', logo: firebaseLogo },
      { name: 'PostgreSQL', logo: postgreLogo },
    ],
  },
  {
    title: 'Languages',
    skills: [
      { name: 'C', logo: cLogo },
      { name: 'C++', logo: cppLogo },
      { name: 'Java', logo: javaLogo },
      { name: 'Python', logo: pythonLogo },
     
      { name: 'JavaScript', logo: javascriptLogo },
     
    ],
  },
  {
    title: 'Tools',
    skills: [
      { name: 'Git', logo: gitLogo },
      { name: 'GitHub', logo: githubLogo },
      { name: 'VS Code', logo: vscodeLogo },
      { name: 'Postman', logo: postmanLogo },
      { name: 'Compass', logo: mcLogo },
      { name: 'Vercel', logo: vercelLogo },
      { name: 'Netlify', logo: netlifyLogo },
      { name: 'Figma', logo: figmaLogo },
    ],
  },
];

     
      
  export const education = [
    {
      id: 0,
      img: pmec,
      school: "Parala Maharaja Engineering College,Brahmapur",
      date: "November 2022 - July 2026",
      grade: "7.66 CGPA",
      desc: "I have completed my Bachelor of Technology in Computer Science and Engineering from Parala Maharaja Engineering College, Brahmapur. During my time at PMEC, I gained a strong foundation in programming, software development, and computer science principles. I have studied courses such as Data Structures, Algorithms, Object-Oriented Programming, Database Management Systems, Web Development, and Software Engineering. I actively participated in various workshops and technical events, which enhanced my skills and knowledge. My experience at PMEC has been instrumental in shaping my technical abilities and professional growth.",
      degree: "B.Tech - Computer Applications",
    },
   
    {
      id: 1,
      img: mps,
      school: "Modern public School,Balasore",
      date: "Apr 2020 - March 2021",
      grade: "8.15 CGPA",
      desc: "I completed my class 12 education from Modern Public School, Balaosre, under the CBSE board, where I studied Physics, Chemistry, and Mathematics (PCM) ",
      degree: "CBSE(XII) - PCM",
    },
    {
  id: 2,
  img: svcs,
  school: "St Vincent Convent School",
  date: "Apr 2018 - March 2019",
  grade: "8.80 CGPA",
  desc: "I completed my class 10 education from St Vincent Convent School, Balasore, under the ICSE board, where I studied Science with Computer.",
  degree: "ICSE(X), Science with Computer Application",
},

  ];
  
  export const projects = [
    {
      id: 0,
      title: "Chatly Real time Messenger App",
      description:
        "Chatly – A fast, secure, and simple real-time messenger to chat, share, and stay connected anytime, anywhere. With Chatly, you can connect with friends, family, and colleagues in real-time.",
      image: chatly,
      tags: ["React JS", "Node.js", "MongoDB", "Express", "HTML", "CSS", "Socket io","Tailwind"],
      github: "https://github.com/adityabubna23/chatly",
      webapp: "https://chatly-a-messaging-app.onrender.com",
    },
    {
      id: 1,
      title: "Hostel Management System",
      description:
        "A smart and easy-to-use platform for managing hostel rooms, student records, fees, and daily operations—all in one place.",
      image: hostel,
      tags: ["React JS", "Node.js", "MongoDB", "Express", "HTML", "CSS", "Tailwind","Typescript"],
      github: "https://github.com/adityabubna23/Hostel-Hub",
      webapp: "https://hostel-hub-sand.vercel.app/",
    },
    {
      id: 2,
      title: "Shoplyst- Ecommerce Website",
      description:
        " A one-stop online store offering a wide range of products with secure payments, fast delivery, and a seamless shopping experience. Shoplyst is your go-to destination for all your online shopping needs.",
      image: shop,
      tags: ["React JS", "MongoDB", "HTML", "CSS", "JavaScript","Express","Node.js"],
      github: "https://github.com/adityabubna23/shoplyst",
      webapp: "https://shoplyst-a-fullstack-e-commerce-app.onrender.com",
    },
   
    
  ];  