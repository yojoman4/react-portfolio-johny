import { RiReactjsLine } from "react-icons/ri";
import { TbBrandNextjs } from "react-icons/tb";
import { SiMongodb, SiTypescript, SiTailwindcss } from "react-icons/si";
import { FaNodeJs, FaGitAlt } from "react-icons/fa";
import { motion } from "framer-motion";
import { SKILLS } from "../constants";

const iconVariants = (duration) => ({
  initial: { y: -10 },
  animate: {
    y: [10, -10],
    transition: {
      duration: duration,
      ease: "linear",
      repeat: Infinity,
      repeatType: "reverse",
    },
  },
});

const ICONS = [
  { Icon: RiReactjsLine, duration: 2.5 },
  { Icon: TbBrandNextjs, duration: 3 },
  { Icon: SiTypescript, duration: 5 },
  { Icon: SiTailwindcss, duration: 4 },
  { Icon: FaNodeJs, duration: 6 },
  { Icon: SiMongodb, duration: 3.5 },
  { Icon: FaGitAlt, duration: 4.5 },
];

function Technologies() {
  return (
    <div className="border-b border-neutral-900 pb-24">
      <motion.h1
        whileInView={{ opacity: 1, y: 0 }}
        initial={{ opacity: 0, y: -100 }}
        transition={{ duration: 1.5 }}
        className="my-20 text-center text-4xl"
      >
        Skills & Technologies
      </motion.h1>

      <motion.div
        whileInView={{ opacity: 1, x: 0 }}
        initial={{ opacity: 0, x: -100 }}
        transition={{ duration: 1.5 }}
        className="flex flex-wrap items-center justify-center gap-4"
      >
        {ICONS.map(({ Icon, duration }, index) => (
          <motion.div
            key={index}
            variants={iconVariants(duration)}
            initial="initial"
            animate="animate"
            className="rounded-2xl border-4 border-neutral-800 p-4"
          >
            <Icon className="text-7xl text-cyan-400" />
          </motion.div>
        ))}
      </motion.div>

      <div className="mt-16 grid gap-6 md:grid-cols-2">
        {SKILLS.map((group) => (
          <motion.div
            key={group.category}
            whileInView={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 40 }}
            transition={{ duration: 0.8 }}
            className="rounded-2xl border border-neutral-800 p-6"
          >
            <h3 className="mb-4 text-lg font-semibold text-neutral-200">
              {group.category}
            </h3>
            <div className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="rounded bg-neutral-900 px-2 py-1 text-sm font-medium text-purple-300"
                >
                  {item}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default Technologies;
