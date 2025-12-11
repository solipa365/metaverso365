"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { TypingText } from "../components";
import { fadeIn, staggerContainer } from "../utils/motion";

const About = () => (
  <section className="paddings relative z-10">
    <div className="gradient-02 z-0" />
    <motion.div
      variants={staggerContainer(0.25, 0.25)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: false, amount: 0.25 }}
      className="innerWidth mx-auto flexCenter flex-col"
    >
      <TypingText title="| Sobre o Metaverso" textStyles="text-center" />

      <motion.p
        variants={fadeIn("up", "tween", 0.2, 1)}
        className="mt-[8px] font-normal sm:text-[32px] text-[20px] text-center text-secondary-white"
      >
        <span className="font-extrabold text-white">Metaverso</span> é uma novidade
        no futuro, onde você pode aproveitar o mundo virtual sentindo
        como se ele fosse realmente real, você pode sentir o que sente neste
        mundo metaverso, porque este é realmente a &nbsp;
        <span className="font-extrabold text-white">
        loucura do metaverso
        </span>
        &nbsp; de hoje, usando apenas&nbsp;
        <span className="font-extrabold text-white">VR</span> dispositivos que você pode
        explorar facilmente o mundo do metaverso que você deseja, transformar seus sonhos em
        realidade. Deixe&nbsp;
        <span className="font-extrabold text-white">explorar</span> a loucura
        do metaverso rolando para baixo
      </motion.p>
      <motion.div variants={fadeIn("up", "tween", 0.3, 1)}>
        <Link href="#explore">
          <Image
            src="/arrow-down.svg"
            width={18}
            height={28}
            alt="arrow down"
            className="object-contain mt-[28px]"
          />
        </Link>
      </motion.div>
    </motion.div>
  </section>
);

export default About;
