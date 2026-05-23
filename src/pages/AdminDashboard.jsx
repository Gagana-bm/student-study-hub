import React, { useState, useEffect } from 'react';
import { 
  ShieldCheck, 
  Users, 
  FileText, 
  Trash2, 
  Eye, 
  BarChart3, 
  AlertTriangle,
  CheckCircle,
  XCircle,
  Search
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { collection, getDocs, deleteDoc, doc, query, orderBy } from 'firebase/firestore';
import { db } from '../firebase/config';
import Button from '../components/Button';
import Input from '../components/Input';
import toast from 'react-hot-toast';
import { Link } from 'react-router-dom';

const AdminDashboard = () => {
  const [resources, setResources] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('resources'); // resources, users

  useEffect(() => {
    const fetchAdminData = async () => {
      try {
        setLoading(true);
        // Fetch resources
        const resSnap = await getDocs(query(collection(db, 'resources'), orderBy('uploadedAt', 'desc')));
        const resData = resSnap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setResources(resData);

        // Fetch users
        const userSnap = await getDocs(collection(db, 'users'));
        const userData = userSnap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setUsers(userData);
      } catch (error) {
        console.error('Error fetching admin data:', error);
        toast.error('Failed to load administrative data');
      } finally {
        setLoading(false);
      }
    };

    fetchAdminData();
  }, []);

  const handleDeleteResource = async (id) => {
    if (window.confirm('PERMANENTLY DELETE this resource? This action cannot be undone.')) {
      try {
        await deleteDoc(doc(db, 'resources', id));
        setResources(prev => prev.filter(res => res.id !== id));
        toast.success('Resource removed from platform');
      } catch (error) {
        toast.error('Deletion failed');
      }
    }
  };

  const filteredResources = resources.filter(res => 
    res.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    res.uploadedBy.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredUsers = users.filter(user => 
    user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const StatBox = ({ label, value, icon: Icon, color }) => (
    <div className="glass-card p-6 rounded-3xl flex items-center gap-5">
      <div className={`p-4 rounded-2xl ${color} bg-opacity-10 text-opacity-100`}>
        <Icon size={24} className={color.replace('bg-', 'text-')} />
      </div>
      <div>
        <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">{label}</p>
        <h3 className="text-2xl font-black dark:text-white">{value}</h3>
      </div>
    </div>
  );

  return (
    <div className="space-y-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <ShieldCheck className="text-primary-600" size={20} />
            <span className="text-sm font-bold text-primary-600 uppercase tracking-widest">Administrator Portal</span>
          </div>
          <h1 className="text-3xl font-black dark:text-white">Platform Control Panel</h1>
        </div>
        <div className="w-full md:w-80">
          <Input 
            placeholder={`Search ${activeTab}...`}
            icon={Search}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Admin Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatBox label="Total Users" value={users.length} icon={Users} color="bg-primary-500" />
        <StatBox label="Total Resources" value={resources.length} icon={FileText} color="bg-secondary-500" />
        <StatBox label="Inappropriate Flags" value="0" icon={AlertTriangle} color="bg-amber-500" />
      </div>

      {/* Content Tabs */}
      <div className="space-y-6">
        <div className="flex gap-2 p-1.5 bg-slate-100 dark:bg-slate-900/50 rounded-2xl w-fit">
          <button 
            onClick={() => setActiveTab('resources')}
            className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${activeTab === 'resources' ? 'bg-white dark:bg-slate-800 shadow-lg text-primary-600' : 'text-slate-500'}`}
          >
            Manage Resources
          </button>
          <button 
            onClick={() => setActiveTab('users')}
            className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${activeTab === 'users' ? 'bg-white dark:bg-slate-800 shadow-lg text-primary-600' : 'text-slate-500'}`}
          >
            Manage Users
          </button>
        </div>

        <div className="glass-card rounded-[2rem] overflow-hidden border-white/20">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-800/50">
                  {activeTab === 'resources' ? (
                    <>
                      <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest">Resource</th>
                      <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest">Uploader</th>
                      <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest">Type</th>
                      <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest">Date</th>
                      <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest text-right">Actions</th>
                    </>
                  ) : (
                    <>
                      <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest">User</th>
                      <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest">Email</th>
                      <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest">Role</th>
                      <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest">Joined</th>
                      <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest text-right">Actions</th>
                    </>
                  )}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {loading ? (
                  Array(5).fill(0).map((_, i) => (
                    <tr key={i} className="animate-pulse">
                      <td colSpan={5} className="px-6 py-8">
                        <div className="h-4 bg-slate-100 dark:bg-slate-800 rounded w-full" />
                      </td>
                    </tr>
                  ))
                ) : activeTab === 'resources' ? (
                  filteredResources.map((res) => (
                    <tr key={res.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
                      <td className="px-6 py-4">
                        <div>
                          <p className="font-bold dark:text-white truncate max-w-[200px]">{res.title}</p>
                          <p className="text-xs text-slate-500">{res.subject}</p>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2 text-sm">
                          <img src={res.uploadedBy.photoURL} alt="" className="w-6 h-6 rounded-full" />
                          <span className="dark:text-slate-300">{res.uploadedBy.name}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="px-2 py-1 bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 text-[10px] font-bold rounded-md uppercase">
                          {res.type}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-500">
                        {new Date(res.uploadedAt?.seconds * 1000).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex justify-end gap-2">
                          <Link to={`/resource/${res.id}`} target="_blank">
                            <button className="p-2 text-slate-400 hover:text-primary-600 hover:bg-primary-50 dark:hover:bg-primary-900/20 rounded-lg transition-all">
                              <Eye size={18} />
                            </button>
                          </Link>
                          <button 
                            onClick={() => handleDeleteResource(res.id)}
                            className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-all"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  filteredUsers.map((user) => (
                    <tr key={user.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <img src={user.photoURL} alt="" className="w-8 h-8 rounded-xl" />
                          <span className="font-bold dark:text-white">{user.name}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-500">{user.email}</td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-1 ${user.role === 'admin' ? 'bg-purple-100 text-purple-600 dark:bg-purple-900/20 dark:text-purple-400' : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400'} text-[10px] font-bold rounded-md uppercase`}>
                          {user.role}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-500">{user.joinedDate}</td>
                      <td className="px-6 py-4 text-right">
                        <button className="text-xs font-bold text-primary-600 hover:underline">Edit Role</button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
          
          {((activeTab === 'resources' && filteredResources.length === 0) || (activeTab === 'users' && filteredUsers.length === 0)) && !loading && (
            <div className="py-20 text-center">
              <BarChart3 size={48} className="text-slate-200 mx-auto mb-4" />
              <p className="text-slate-500">No matching records found.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
