import React from 'react';
import { motion } from 'framer-motion';

const Message = () => {
  return (
    <motion.div
      className="message-box"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.7, delay: 1.2 }}
    >
      <p>
        Wishing you the best on your special day! May your year be filled with joy, laughter, and unforgettable memories. Cheers to another amazing year! 🎈
      </p>
    </motion.div>
  );
};

export default Message;