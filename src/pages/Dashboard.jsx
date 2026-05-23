import React, { useState, useEffect } from 'react';
import { 
  FileText, 
  Users, 
  Download, 
  TrendingUp, 
  Clock, 
  ArrowRight,
  Plus
} from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  collection, 
  query, 
  orderBy, 
  limit, 
  getDocs, 
  where 
} from 'firebase/firestore';
import { db } from '../firebase/config';
import { useAuth } from '../context/AuthContext';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import Button from '../components/Button';
import SEO from '../components/SEO';

const Dashboard = () => {
  const { userData } = useAuth();
  const [recentResources, setRecentResources] = useState([]);
  const [stats, setStats] = useState({
    totalResources: 0,
    totalDownloads: 0,
    myUploads: 0
  });
  const [loading, setLoading] = useState(true);

  // Dummy data for the chart
  const chartData = [
    { name: 'Mon', downloads: 40 },
    { name: 'Tue', downloads: 30 },
    { name: 'Wed', downloads: 60 },
    { name: 'Thu', downloads: 80 },
    { name: 'Fri', downloads: 50 },
    { name: 'Sat', downloads: 90 },
    { name: 'Sun', downloads: 100 },
  ];

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        // Fetch recent resources
        const q = query(collection(db, 'resources'), orderBy('uploadedAt', 'desc'), limit(5));
        const querySnapshot = await getDocs(q);
        const resources = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setRecentResources(resources);

        // Fetch counts (In production, use a separate stats doc or Cloud Functions)
        const allResources = await getDocs(collection(db, 'resources'));
        const myResources = await getDocs(query(collection(db, 'resources'), where('uploadedBy.uid', '==', userData?.uid)));
        
        let downloads = 0;
        allResources.docs.forEach(doc => downloads += (doc.data().downloads || 0));

        setStats({
          totalResources: allResources.size,
          totalDownloads: downloads,
          myUploads: myResources.size
        });
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    if (userData) fetchDashboardData();
  }, [userData]);

  const StatCard = ({ title, value, icon: Icon, color, delay }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className="glass-card p-6 rounded-3xl"
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{title}</p>
          <h3 className="text-3xl font-bold mt-1 dark:text-white">{value}</h3>
        </div>
        <div className={`p-3 rounded-2xl ${color} bg-opacity-10 text-opacity-100`}>
          <Icon size={24} className={color.replace('bg-', 'text-')} />
        </div>
      </div>
    </motion.div>
  );

  return (
    <div className="space-y-10">
      <SEO title="Dashboard" description="View your study resource statistics and recent activity." />
      {/* Welcome Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-bold dark:text-white">Welcome back, {userData?.name.split(' ')[0]}! 👋</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">Here's what's happening in your study community.</p>
        </div>
        <Link to="/upload">
          <Button icon={Plus}>Upload Resource</Button>
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard 
          title="Total Resources" 
          value={stats.totalResources} 
          icon={FileText} 
          color="bg-primary-500" 
          delay={0.1}
        />
        <StatCard 
          title="Total Downloads" 
          value={stats.totalDownloads} 
          icon={Download} 
          color="bg-emerald-500" 
          delay={0.2}
        />
        <StatCard 
          title="My Uploads" 
          value={stats.myUploads} 
          icon={TrendingUp} 
          color="bg-purple-500" 
          delay={0.3}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Activity Chart */}
        <div className="lg:col-span-2 space-y-6">
          <div className="glass-card p-8 rounded-3xl h-[400px]">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-xl font-bold dark:text-white">Platform Activity</h3>
              <select className="bg-slate-100 dark:bg-slate-800 border-none rounded-lg px-3 py-1 text-sm dark:text-slate-300 outline-none">
                <option>Last 7 Days</option>
                <option>Last 30 Days</option>
              </select>
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="colorDownloads" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  />
                  <Area type="monotone" dataKey="downloads" stroke="#0ea5e9" strokeWidth={3} fillOpacity={1} fill="url(#colorDownloads)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Recent Uploads */}
        <div className="space-y-6">
          <div className="glass-card p-8 rounded-3xl h-full flex flex-col">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold dark:text-white">Recent Uploads</h3>
              <Link to="/browse" className="text-sm font-semibold text-primary-600 hover:underline flex items-center gap-1">
                View all <ArrowRight size={14} />
              </Link>
            </div>

            <div className="flex-1 space-y-4">
              {loading ? (
                Array(5).fill(0).map((_, i) => (
                  <div key={i} className="flex gap-4 animate-pulse">
                    <div className="w-12 h-12 bg-slate-200 dark:bg-slate-800 rounded-xl"></div>
                    <div className="flex-1 space-y-2 py-1">
                      <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-3/4"></div>
                      <div className="h-3 bg-slate-200 dark:bg-slate-800 rounded w-1/2"></div>
                    </div>
                  </div>
                ))
              ) : recentResources.length > 0 ? (
                recentResources.map((res) => (
                  <Link 
                    key={res.id} 
                    to={`/resource/${res.id}`}
                    className="flex items-center gap-4 p-3 rounded-2xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors group"
                  >
                    <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center rounded-xl text-primary-600">
                      <FileText size={22} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-slate-800 dark:text-slate-200 truncate group-hover:text-primary-600 transition-colors">
                        {res.title}
                      </h4>
                      <p className="text-xs text-slate-500 dark:text-slate-500 mt-0.5">{res.subject}</p>
                    </div>
                    <div className="text-xs text-slate-400">
                      <Clock size={12} className="inline mr-1" />
                      {new Date(res.uploadedAt?.seconds * 1000).toLocaleDateString()}
                    </div>
                  </Link>
                ))
              ) : (
                <div className="flex flex-col items-center justify-center py-10 text-center">
                  <div className="p-4 bg-slate-100 dark:bg-slate-800 rounded-full mb-4">
                    <FileText size={32} className="text-slate-400" />
                  </div>
                  <p className="text-slate-500 dark:text-slate-400">No resources found</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
