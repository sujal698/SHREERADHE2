import { motion } from 'framer-motion';
import { useLocation } from 'react-router-dom';

export default function PageWrapper({ children, className = '' }) {
  const location = useLocation();
  const isInternalPage = location.pathname !== '/';
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className={`${className} ${isInternalPage ? 'pt-36 min-h-screen' : ''}`}
    >
      {children}
    </motion.div>
  );
}
