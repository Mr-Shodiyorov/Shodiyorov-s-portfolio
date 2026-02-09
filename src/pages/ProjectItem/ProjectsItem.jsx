// ...existing code...
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import projects from "../../project-data";
import "./ProjectsItem.css";
import CursorBlur from "../../components/CursonBlur/CursonBlur";
import { useTranslation } from "react-i18next";
import ClickSpark from "@/component/ClickSpark";
// added import — adjust path if your Aurora component is located elsewhere
import Aurora from "../../component/Aurora";

export default function ProjectItem() {
  const { t } = useTranslation();
  const { id } = useParams();
  const Project = projects.find((item) => item.id === Number(id));

  if (!Project) return <div>{t("projectItem.notFound")}</div>;

  return (
    <ClickSpark
      sparkColor="#fff"
      sparkSize={12}
      sparkRadius={20}
      sparkCount={10}
      duration={400}
      easing="ease-out"
      extraScale={1.5}
    >
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="project-detail"
      >
        {/* Aurora background (absolute, behind content) */}
        <div className="project-aurora-wrapper" aria-hidden="true">
          <Aurora
            colorStops={["#ffffff","#ffffff","#ffffff"]}
            blend={0.39}
            amplitude={1.0}
            speed={1.4}
          />
        </div>

        <div className="container">
          <div className="project__top">
            <motion.img
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              src={Project.image}
              alt={Project.title}
              className="project-detail__image"
            />
            <motion.div
              initial={{ x: 50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="project__content"
            >
              <h2>{Project.title}</h2>
              <p>{Project.fullDesc}</p>
            </motion.div>
          </div>

          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="project-tech"
          >
            <h4>{t("projectItem.techTitle")}</h4>
            <ul>
              {Project.tech.map((t, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.6 + index * 0.1 }}
                >
                  {t}
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="project-links"
          >
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href={Project.liveLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn primary"
            >
              {t("projectItem.viewBtn")}
            </motion.a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            <Link to="/projects" className="btn back-btn">
              {t("projectItem.backBtn")}
            </Link>
          </motion.div>
        </div>
        <CursorBlur />
      </motion.section>
    </ClickSpark>
  );
}
// ...existing code...