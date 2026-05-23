import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Library, ArrowLeft } from 'lucide-react';
import Button from '../components/Button';

const NotFound = () => {
  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-slate-50 dark:bg-dark-bg transition-colors duration-300 relative overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary-500/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-secondary-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-md w-full text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: 'spring', damping: 15 }}
          className="mb-8"
        >
          <div className="w-32 h-32 bg-primary-100 dark:bg-primary-900/30 rounded-[3rem] flex items-center justify-center mx-auto mb-8 rotate-12">
            <Library size={64} className="text-primary-600 -rotate-12" />
          </div>
          <h1 className="text-9xl font-black text-slate-200 dark:text-slate-800 absolute -top-10 left-1/2 -translate-x-1/2 -z-10 select-none">
            404
          </h1>
          <h2 className="text-4xl font-black dark:text-white mb-4">Lost in Space?</h2>
          <p className="text-slate-500 dark:text-slate-400 mb-10 leading-relaxed">
            The resource you're looking for has moved to another dimension or never existed in this one.
          </p>
        </motion.div>

        <Link to="/">
          <Button icon={ArrowLeft} className="w-full h-14 rounded-2xl text-lg">
            Back to Reality
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
