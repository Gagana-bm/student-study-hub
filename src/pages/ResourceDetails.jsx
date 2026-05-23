import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { 
  FileText, 
  Download, 
  ExternalLink, 
  Calendar, 
  User, 
  Tag, 
  ArrowLeft,
  Share2,
  Bookmark,
  ChevronRight,
  ShieldAlert
} from 'lucide-react';
import { motion } from 'framer-motion';
import { doc, getDoc, updateDoc, increment } from 'firebase/firestore';
import { db } from '../firebase/config';
import Button from '../components/Button';
import toast from 'react-hot-toast';

const ResourceDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [resource, setResource] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchResource = async () => {
      try {
        const docRef = doc(db, 'resources', id);
        const docSnap = await getDoc(docRef);
        
        if (docSnap.exists()) {
          setResource({ id: docSnap.id, ...docSnap.data() });
        } else {
          toast.error('Resource not found');
          navigate('/browse');
        }
      } catch (error) {
        console.error('Error fetching resource:', error);
        toast.error('Failed to load resource');
      } finally {
        setLoading(false);
      }
    };

    fetchResource();
  }, [id, navigate]);

  const handleDownload = async () => {
    if (!resource) return;
    
    try {
      // Increment download count
      const docRef = doc(db, 'resources', id);
      await updateDoc(docRef, {
        downloads: increment(1)
      });
      
      // Open file in new tab
      window.open(resource.fileURL, '_blank');
      
      // Update local state
      setResource(prev => ({ ...prev, downloads: (prev.downloads || 0) + 1 }));
    } catch (error) {
      console.error('Error updating download count:', error);
    }
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    toast.success('Link copied to clipboard!');
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <div className="w-16 h-16 border-4 border-primary-600 border-t-transparent rounded-full animate-spin" />
        <p className="mt-4 text-slate-500 font-medium">Loading resource details...</p>
      </div>
    );
  }

  if (!resource) return null;

  return (
    <div className="max-w-5xl mx-auto pb-20">
      <button 
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-slate-500 hover:text-primary-600 font-medium mb-8 transition-colors group"
      >
        <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
        Back to Resources
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card p-8 lg:p-12 rounded-[2.5rem] border-white/20"
          >
            <div className="flex items-center gap-3 mb-6">
              <span className="px-4 py-1.5 bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 text-xs font-bold rounded-full uppercase tracking-wider">
                {resource.type}
              </span>
              <span className="text-slate-300 dark:text-slate-700">•</span>
              <span className="text-sm font-medium text-slate-500">{resource.subject}</span>
            </div>

            <h1 className="text-3xl lg:text-4xl font-black dark:text-white mb-6 leading-tight">
              {resource.title}
            </h1>

            <div className="flex flex-wrap gap-6 mb-10 text-sm text-slate-500 dark:text-slate-400">
              <div className="flex items-center gap-2">
                <Calendar size={18} className="text-primary-500" />
                <span>Uploaded on {new Date(resource.uploadedAt?.seconds * 1000).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
              </div>
              <div className="flex items-center gap-2">
                <Download size={18} className="text-emerald-500" />
                <span>{resource.downloads || 0} Downloads</span>
              </div>
            </div>

            <div className="prose dark:prose-invert max-w-none">
              <h3 className="text-xl font-bold mb-4 dark:text-white">Description</h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed whitespace-pre-wrap">
                {resource.description}
              </p>
            </div>

            {resource.tags && resource.tags.length > 0 && (
              <div className="mt-10 pt-8 border-t border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 mb-4">
                  <Tag size={18} />
                  <span className="text-sm font-bold uppercase tracking-wider">Tags</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {resource.tags.map(tag => (
                    <span key={tag} className="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-sm font-medium rounded-xl">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </div>

        {/* Sidebar Actions */}
        <div className="space-y-6">
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="glass-card p-8 rounded-[2.5rem] sticky top-28"
          >
            <div className="space-y-4">
              <Button 
                className="w-full h-14 rounded-2xl text-lg shadow-xl shadow-primary-500/20"
                onClick={handleDownload}
                icon={resource.type === 'External Link' ? ExternalLink : Download}
              >
                {resource.type === 'External Link' ? 'Open Link' : 'Download PDF'}
              </Button>
              
              <div className="grid grid-cols-2 gap-4">
                <Button 
                  variant="outline" 
                  className="h-12 rounded-xl"
                  icon={Share2}
                  onClick={handleShare}
                >
                  Share
                </Button>
                <Button 
                  variant="outline" 
                  className="h-12 rounded-xl"
                  icon={Bookmark}
                >
                  Save
                </Button>
              </div>
            </div>

            <div className="mt-8 pt-8 border-t border-slate-100 dark:border-slate-800 space-y-6">
              <div className="flex items-center gap-4">
                <img 
                  src={resource.uploadedBy.photoURL} 
                  alt={resource.uploadedBy.name} 
                  className="w-12 h-12 rounded-2xl object-cover"
                />
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Uploaded By</p>
                  <p className="font-bold dark:text-white">{resource.uploadedBy.name}</p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-500">Department</span>
                  <span className="font-semibold dark:text-white text-right">{resource.department}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-500">Semester</span>
                  <span className="font-semibold dark:text-white">{resource.semester}</span>
                </div>
              </div>
            </div>

            <div className="mt-8 p-4 bg-amber-50 dark:bg-amber-900/20 border border-amber-100 dark:border-amber-900/30 rounded-2xl flex gap-3">
              <ShieldAlert className="text-amber-600 shrink-0" size={20} />
              <p className="text-xs text-amber-800 dark:text-amber-400 leading-relaxed">
                Report this resource if it contains inappropriate content or copyrighted material.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default ResourceDetails;
