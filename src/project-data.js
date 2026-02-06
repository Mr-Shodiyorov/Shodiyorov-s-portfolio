import project1 from "../src/assets/project-1.png";
import project2 from "../src/assets/project-2.png";
import project3 from "../src/assets/project-3.png";
import project4 from "../src/assets/project-4.png";
import project5 from "../src/assets/project-5.png";
import project6 from "../src/assets/project-6.png";
const projects = [
  {
    id: 1,
    title: "Positivus copy version",
    shortDesc: "This is copied version of positivus site",
    fullDesc:
      "This project is a fully responsive copy of the Positivus agency website built using only HTML and CSS. The main goal of this project was to practice creating a clean and modern layout without using any frameworks or libraries. It focuses on mobile-first design, responsive grid and flexbox layouts.",
    image: project1,
    tech: ["HTML", "CSS", "Netlify"],
    liveLink: "https://better-positive-project.netlify.app",
  },
  {
    id: 2,
    title: "AirBnb",
    shortDesc: "A responsive clone of the Airbnb website",
    fullDesc:
      "This project is a fully responsive clone of the Airbnb website created using HTML, CSS, and JavaScript. It includes interactive features such as a functional navigation menu, image sliders, and dynamic UI elements that enhance the user experience.",
    image: project2,
    tech: ["HTML", "CSS", "JavaScript", "Netlify"],
    liveLink: "https://notbairbn.netlify.app",
  },
  {
    id: 3,
    title: "ShopCo",
    shortDesc: "The project of site ShopCo with real back-end",
    fullDesc:
      "ShopCo is a full-stack E-commerce platform designed to provide a seamless, high-performance shopping experience. Unlike static templates, this project features a robust custom backend that handles real-time data persistence, user authentication, and complex business logic.",
    image: project3,
    tech: ["React", "Tailwind CSS", "Netlify"],
    liveLink: "https://shop-co-clothes.netlify.app/",
  },
  {
    id: 4,
    title: "React Quiz",
    shortDesc:
      "React Quiz App A dynamic, high-performance testing application built with React.js.",
    fullDesc:
      "The React Quiz App is a professional-grade web application designed to test technical knowledge through an interactive and time-bound interface. By moving away from standard useState patterns and utilizing a complex Reducer Pattern, the app ensures a predictable and scalable state machine for the entire quiz lifecycle.",
    image: project4,
    tech: ["React", "useReducer", "Netlify"],
    liveLink: "https://new-react-quiz-app.netlify.app/",
  },
  {
    id: 5,
    title: "Weather App",
    shortDesc:
      "Real-time global forecasts and essential weather data in one click.",
    fullDesc:
      "Weather25 is a high-performance web application designed to provide you with instant, accurate, and hyper-local weather information. Built with a focus on simplicity and speed, it eliminates the clutter of traditional weather sites, delivering the essential data you need to plan your day with confidence.",
    image: project5,
    tech: ["HTML", "Css", "Javascript", "Netlify"],
    liveLink: "https://weather-website25.netlify.app/",
  },
  {
    id: 6,
    title: "Tug Of Math",
    shortDesc:
      "A competitive multiplayer math challenge where speed and accuracy win.",
    fullDesc:
      "Tug of Math is an intense, fast-paced educational game that transforms mathematics into a competitive tug-of-war experience. Designed for two teams or individual rivals, this app turns boring arithmetic into a high-stakes race against the clock.",
    image: project6,
    tech: ["Context API", "useReducer", "React", "Netlify"],
    liveLink: "https://two-team-quiz.netlify.app/",
  },
];
export default projects;
