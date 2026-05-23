import React, { useState, useEffect } from 'react';
import { 
  User, 
  Mail, 
  Calendar, 
  Shield, 
  FileText, 
  ExternalLink, 
  Trash2, 
  Edit3,
  Camera
} from 'lucide-react';
import { motion } from 'framer-motion';
import { collection, query, where, getDocs, deleteDoc, doc } from 'firebase/firestore';
import { db } from '../firebase/config';
import { useAuth } from '../context/AuthContext';
import Button from '../components/Button';
import toast from 'react-hot-toast';
import { Link } from 'react-router-dom';

const UserProfile = () => {
  const { userData, currentUser } = useAuth();
  const [userResources, setUserResources] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUserResources = async () => {
      if (!currentUser) return;
      try {
        const q = query(collection(db, 'resources'), where('uploadedBy.uid', '==', currentUser.uid));
        const querySnapshot = await getDocs(q);
        const resources = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setUserResources(resources);
      } catch (error) {
        console.error('Error fetching user resources:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchUserResources();
  }, [currentUser]);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this resource?')) {
      try {
        await deleteDoc(doc(db, 'resources', id));
        setUserResources(prev => prev.filter(res => res.id !== id));
        toast.success('Resource deleted');
      } catch (error) {
        toast.error('Failed to delete resource');
      }
    }
  };

  return (
    <div className="max-w-6xl mx-auto pb-20">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Profile Card */}
        <div className="space-y-6">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-card p-8 rounded-[2.5rem] text-center relative overflow-hidden"
          >
            {/* Header Background */}
            <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-r from-primary-500 to-secondary-500 opacity-20" />
            
            <div className="relative mt-4 mb-6">
              <div className="w-32 h-32 rounded-[2rem] border-4 border-white dark:border-slate-800 mx-auto overflow-hidden shadow-xl">
                <img 
                  src={userData?.photoURL} 
                  alt={userData?.name} 
                  className="w-full h-full object-cover"
                />
              </div>
              <button className="absolute bottom-0 right-1/2 translate-x-16 p-2.5 bg-primary-600 text-white rounded-xl shadow-lg hover:bg-primary-700 transition-colors">
                <Camera size={18} />
              </button>
            </div>

            <h2 className="text-2xl font-black dark:text-white">{userData?.name}</h2>
            <p className="text-slate-500 dark:text-slate-400 mt-1">{userData?.email}</p>

            <div className="mt-8 pt-8 border-t border-slate-100 dark:border-slate-800 space-y-4">
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2 text-slate-500">
                  <Shield size={16} />
                  <span>Role</span>
                </div>
                <span className="font-bold text-primary-600 capitalize">{userData?.role}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2 text-slate-500">
                  <Calendar size={16} />
                  <span>Joined</span>
                </div>
                <span className="font-bold dark:text-slate-200">{userData?.joinedDate}</span>
              </div>
            </div>

            <Button variant="outline" className="w-full mt-8 rounded-2xl h-12">
              Edit Profile
            </Button>
          </motion.div>
        </div>

        {/* My Uploads */}
        <div className="lg:col-span-2 space-y-8">
          <div className="flex items-center justify-between">
            <h3 className="text-2xl font-bold dark:text-white">My Uploads</h3>
            <span className="px-4 py-1.5 bg-slate-100 dark:bg-slate-800 rounded-full text-sm font-bold text-slate-600 dark:text-slate-400">
              {userResources.length} Resources
            </span>
          </div>

          <div className="space-y-4">
            {loading ? (
              Array(3).fill(0).map((_, i) => (
                <div key={i} className="glass-card p-6 rounded-3xl animate-pulse flex gap-6">
                  <div className="w-16 h-16 bg-slate-200 dark:bg-slate-800 rounded-2xl" />
                  <div className="flex-1 space-y-3">
                    <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-1/2" />
                    <div className="h-3 bg-slate-200 dark:bg-slate-800 rounded w-1/4" />
                  </div>
                </div>
              ))
            ) : userResources.length > 0 ? (
              userResources.map((res) => (
                <motion.div 
                  layout
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  key={res.id}
                  className="glass-card p-6 rounded-3xl hover:border-primary-500/30 transition-all group"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center gap-6">
                    <div className="w-16 h-16 bg-primary-50 dark:bg-primary-900/20 rounded-2xl flex items-center justify-center text-primary-600 shrink-0">
                      {res.type === 'External Link' ? <ExternalLink size={28} /> : <FileText size={28} />}
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <h4 className="text-lg font-bold dark:text-white truncate group-hover:text-primary-600 transition-colors">
                        {res.title}
                      </h4>
                      <div className="flex flex-wrap gap-4 mt-1 text-sm text-slate-500">
                        <span>{res.subject}</span>
                        <span>•</span>
                        <span>{res.downloads || 0} Downloads</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <Link to={`/resource/${res.id}`}>
                        <button className="p-3 text-slate-400 hover:text-primary-600 hover:bg-primary-50 dark:hover:bg-primary-900/20 rounded-xl transition-all">
                          <Edit3 size={20} />
                        </button>
                      </Link>
                      <button 
                        onClick={() => handleDelete(res.id)}
                        className="p-3 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl transition-all"
                      >
                        <Trash2 size={20} />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))
            ) : (
              <div className="glass-card p-12 rounded-[2.5rem] text-center">
                <div className="w-20 h-20 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-6">
                  <FileText size={32} className="text-slate-400" />
                </div>
                <h4 className="text-xl font-bold dark:text-white">You haven't uploaded anything yet</h4>
                <p className="text-slate-500 dark:text-slate-400 mt-2 mb-8">Share your first study resource with the community!</p>
                <Link to="/upload">
                  <Button>Start Uploading</Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;
