import React from 'react';
import { motion } from 'framer-motion';

const Header = ({ friendName }) => {
  return (
    <motion.header
      className="header"
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <h1>Happy Birthday,</h1>
      <motion.h2
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.5 }}
      >
        {friendName}!
      </motion.h2>
    </motion.header>
  );
};

export default Header;