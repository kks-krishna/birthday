import React from 'react';
import { motion } from 'framer-motion';

import photo1 from '../images/pss2.jpg';
import photo2 from '../images/ps.jpg';
import photo3 from '../images/grp.jpg';
import photo4 from '../images/bike.jpg';
import photo5 from '../images/ph.jpg';
import photo6 from '../images/chhath.jpg';
import photo7 from '../images/ps5.jpg';
import photo8 from '../images/ps4.jpg';
// List your photo URLs here
const photos = [
photo1,
photo2,
photo3,
photo4,
photo5,
photo6,
photo7,
photo8,
];

const galleryVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.3, // This makes each child animate one after the other
      delayChildren: 1.8,   // Delay before the first child starts
    },
  },
};

const photoVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1 },
};

const PhotoGallery = () => {
  return (
    <motion.div
      className="gallery"
      variants={galleryVariants}
      initial="hidden"
      animate="visible"
    >
      <h3>Some of Our Best Moments</h3>
      <div className="gallery-grid">
        {photos.map((photo, index) => (
          <motion.div className="gallery-item" key={index} variants={photoVariants}>
            <img src={photo} alt={`Memory ${index + 1}`} />
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default PhotoGallery;