import React, { useState, useEffect } from 'react';
import { 
  Search, 
  Filter, 
  Grid, 
  List, 
  Download, 
  User, 
  Calendar,
  ChevronDown,
  FileText,
  Link as LinkIcon
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { collection, query, orderBy, getDocs, where } from 'firebase/firestore';
import { db } from '../firebase/config';
import Button from '../components/Button';
import Input from '../components/Input';
import SEO from '../components/SEO';

const BrowseResources = () => {
  const [resources, setResources] = useState([]);
  const [filteredResources, setFilteredResources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [viewType, setViewType] = useState('grid');
  
  // Filters
  const [filters, setFilters] = useState({
    department: 'All',
    semester: 'All',
    type: 'All'
  });

  const departments = ['All', 'Computer Science', 'Mechanical', 'Electrical', 'Civil', 'Electronics', 'Information Technology'];
  const semesters = ['All', 'Sem 1', 'Sem 2', 'Sem 3', 'Sem 4', 'Sem 5', 'Sem 6', 'Sem 7', 'Sem 8'];
  const resourceTypes = ['All', 'PDF', 'Notes', 'External Link'];

  useEffect(() => {
    const fetchResources = async () => {
      try {
        setLoading(true);
        const q = query(collection(db, 'resources'), orderBy('uploadedAt', 'desc'));
        const querySnapshot = await getDocs(q);
        const data = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setResources(data);
        setFilteredResources(data);
      } catch (error) {
        console.error('Error fetching resources:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchResources();
  }, []);

  useEffect(() => {
    let result = resources;

    if (searchQuery) {
      const lowerQuery = searchQuery.toLowerCase();
      result = result.filter(res => 
        res.title.toLowerCase().includes(lowerQuery) || 
        res.subject.toLowerCase().includes(lowerQuery) ||
        res.tags?.some(tag => tag.toLowerCase().includes(lowerQuery))
      );
    }

    if (filters.department !== 'All') {
      result = result.filter(res => res.department === filters.department);
    }

    if (filters.semester !== 'All') {
      result = result.filter(res => res.semester === filters.semester);
    }

    if (filters.type !== 'All') {
      result = result.filter(res => res.type === filters.type);
    }

    setFilteredResources(result);
  }, [searchQuery, filters, resources]);

  const ResourceCard = ({ res }) => (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="glass-card rounded-[2rem] overflow-hidden flex flex-col hover:shadow-2xl hover:shadow-primary-500/10 transition-all duration-300 group"
    >
      <div className="h-40 bg-gradient-to-br from-primary-500 to-secondary-500 relative flex items-center justify-center">
        {res.type === 'External Link' ? (
          <LinkIcon size={48} className="text-white opacity-80" />
        ) : (
          <FileText size={48} className="text-white opacity-80" />
        )}
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 bg-white/20 backdrop-blur-md border border-white/30 text-white text-xs font-bold rounded-full">
            {res.type}
          </span>
        </div>
      </div>

      <div className="p-6 flex-1 flex flex-col">
        <div className="mb-4">
          <h3 className="text-lg font-bold dark:text-white line-clamp-1 group-hover:text-primary-600 transition-colors">
            {res.title}
          </h3>
          <p className="text-sm text-primary-600 font-semibold mt-1">{res.subject}</p>
        </div>

        <div className="flex flex-wrap gap-2 mb-6">
          <span className="text-[10px] px-2 py-0.5 bg-slate-100 dark:bg-slate-800 text-slate-500 rounded-md">
            {res.department}
          </span>
          <span className="text-[10px] px-2 py-0.5 bg-slate-100 dark:bg-slate-800 text-slate-500 rounded-md">
            {res.semester}
          </span>
        </div>

        <div className="mt-auto space-y-4">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <div className="flex items-center gap-1.5">
              <img 
                src={res.uploadedBy.photoURL} 
                alt={res.uploadedBy.name} 
                className="w-5 h-5 rounded-full"
              />
              <span className="truncate max-w-[80px]">{res.uploadedBy.name}</span>
            </div>
            <div className="flex items-center gap-1">
              <Download size={14} />
              <span>{res.downloads || 0}</span>
            </div>
          </div>

          <Link to={`/resource/${res.id}`} className="block">
            <Button variant="outline" className="w-full py-2 text-sm rounded-xl">
              View Details
            </Button>
          </Link>
        </div>
      </div>
    </motion.div>
  );

  return (
    <div className="space-y-8">
      <SEO title="Browse Resources" description="Search and filter thousands of study materials across all departments." />
      {/* Header & Search */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-bold dark:text-white">Explore Resources</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">Discover study materials shared by fellow students.</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="relative w-full lg:w-96">
            <Input 
              placeholder="Search by subject, title or tags..."
              icon={Search}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="h-12"
            />
          </div>
          <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
            <button 
              onClick={() => setViewType('grid')}
              className={`p-2 rounded-lg transition-all ${viewType === 'grid' ? 'bg-white dark:bg-slate-700 shadow-sm text-primary-600' : 'text-slate-500'}`}
            >
              <Grid size={20} />
            </button>
            <button 
              onClick={() => setViewType('list')}
              className={`p-2 rounded-lg transition-all ${viewType === 'list' ? 'bg-white dark:bg-slate-700 shadow-sm text-primary-600' : 'text-slate-500'}`}
            >
              <List size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-4 items-center bg-white dark:bg-slate-900/50 p-4 rounded-[1.5rem] border border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 px-2 mr-2">
          <Filter size={18} />
          <span className="text-sm font-semibold">Filters:</span>
        </div>
        
        {/* Department Filter */}
        <div className="relative group">
          <select 
            value={filters.department}
            onChange={(e) => setFilters({...filters, department: e.target.value})}
            className="appearance-none bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-4 py-2 pr-10 rounded-xl text-sm font-medium dark:text-slate-200 outline-none focus:ring-2 focus:ring-primary-500/20"
          >
            {departments.map(dept => <option key={dept} value={dept}>{dept}</option>)}
          </select>
          <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400" />
        </div>

        {/* Semester Filter */}
        <div className="relative group">
          <select 
            value={filters.semester}
            onChange={(e) => setFilters({...filters, semester: e.target.value})}
            className="appearance-none bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-4 py-2 pr-10 rounded-xl text-sm font-medium dark:text-slate-200 outline-none focus:ring-2 focus:ring-primary-500/20"
          >
            {semesters.map(sem => <option key={sem} value={sem}>{sem}</option>)}
          </select>
          <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400" />
        </div>

        {/* Type Filter */}
        <div className="relative group">
          <select 
            value={filters.type}
            onChange={(e) => setFilters({...filters, type: e.target.value})}
            className="appearance-none bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-4 py-2 pr-10 rounded-xl text-sm font-medium dark:text-slate-200 outline-none focus:ring-2 focus:ring-primary-500/20"
          >
            {resourceTypes.map(type => <option key={type} value={type}>{type}</option>)}
          </select>
          <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400" />
        </div>

        {(filters.department !== 'All' || filters.semester !== 'All' || filters.type !== 'All' || searchQuery) && (
          <button 
            onClick={() => {
              setFilters({ department: 'All', semester: 'All', type: 'All' });
              setSearchQuery('');
            }}
            className="text-xs font-bold text-red-500 hover:underline ml-auto pr-4"
          >
            Reset All
          </button>
        )}
      </div>

      {/* Resource Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {Array(8).fill(0).map((_, i) => (
            <div key={i} className="glass-card h-80 rounded-[2rem] animate-pulse">
              <div className="h-40 bg-slate-200 dark:bg-slate-800" />
              <div className="p-6 space-y-4">
                <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-3/4" />
                <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-1/2" />
                <div className="h-8 bg-slate-200 dark:bg-slate-800 rounded w-full mt-4" />
              </div>
            </div>
          ))}
        </div>
      ) : filteredResources.length > 0 ? (
        <motion.div 
          layout
          className={`grid ${viewType === 'grid' ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4' : 'grid-cols-1'} gap-8`}
        >
          <AnimatePresence>
            {filteredResources.map((res) => (
              <ResourceCard key={res.id} res={res} />
            ))}
          </AnimatePresence>
        </motion.div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="w-24 h-24 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mb-6">
            <Search size={40} className="text-slate-400" />
          </div>
          <h3 className="text-xl font-bold dark:text-white">No resources found</h3>
          <p className="text-slate-500 dark:text-slate-400 mt-2">Try adjusting your filters or search query.</p>
          <Button 
            variant="secondary" 
            className="mt-6"
            onClick={() => {
              setFilters({ department: 'All', semester: 'All', type: 'All' });
              setSearchQuery('');
            }}
          >
            Clear All Filters
          </Button>
        </div>
      )}
    </div>
  );
};

export default BrowseResources;
