import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Upload,
  FileText,
  Link as LinkIcon,
  X,
  Plus,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase/config';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import Button from '../components/Button';
import Input from '../components/Input';

const CLOUDINARY_CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
const CLOUDINARY_UPLOAD_PRESET = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET;

const UploadResource = () => {
  const { userData } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  const [formData, setFormData] = useState({
    title: '',
    subject: '',
    description: '',
    type: 'PDF',
    semester: 'Sem 1',
    department: 'Computer Science',
    externalLink: '',
    tags: []
  });

  const [file, setFile] = useState(null);
  const [tagInput, setTagInput] = useState('');

  const departments = ['Computer Science', 'Mechanical', 'Electrical', 'Civil', 'Electronics', 'Information Technology'];
  const semesters = ['Sem 1', 'Sem 2', 'Sem 3', 'Sem 4', 'Sem 5', 'Sem 6', 'Sem 7', 'Sem 8'];
  const types = ['PDF', 'Notes', 'External Link'];

  const handleAddTag = (e) => {
    if (e.key === 'Enter' && tagInput.trim()) {
      e.preventDefault();
      if (!formData.tags.includes(tagInput.trim())) {
        setFormData({ ...formData, tags: [...formData.tags, tagInput.trim()] });
      }
      setTagInput('');
    }
  };

  const removeTag = (tagToRemove) => {
    setFormData({ ...formData, tags: formData.tags.filter(tag => tag !== tagToRemove) });
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      if (selectedFile.size > 10 * 1024 * 1024) {
        toast.error('File size exceeds 10MB');
        return;
      }
      setFile(selectedFile);
    }
  };

  const uploadToCloudinary = (file) => {
    return new Promise((resolve, reject) => {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('upload_preset', CLOUDINARY_UPLOAD_PRESET);
      formData.append('resource_type', 'auto');

      const xhr = new XMLHttpRequest();
      xhr.open('POST', `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/auto/upload`);

      xhr.upload.onprogress = (event) => {
        if (event.lengthComputable) {
          const progress = (event.loaded / event.total) * 100;
          setUploadProgress(progress);
        }
      };

      xhr.onload = () => {
        if (xhr.status === 200) {
          const response = JSON.parse(xhr.responseText);
          resolve(response.secure_url);
        } else {
          reject(new Error('Upload failed'));
        }
      };

      xhr.onerror = () => reject(new Error('Upload failed'));
      xhr.send(formData);
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.title || !formData.subject || !formData.description) {
      return toast.error('Please fill in all required fields');
    }

    if (formData.type !== 'External Link' && !file) {
      return toast.error('Please select a file to upload');
    }

    if (formData.type === 'External Link' && !formData.externalLink) {
      return toast.error('Please provide an external link');
    }

    try {
      setLoading(true);
      let fileURL = formData.externalLink;

      if (formData.type !== 'External Link' && file) {
        fileURL = await uploadToCloudinary(file);
      }

      await addDoc(collection(db, 'resources'), {
        title: formData.title,
        subject: formData.subject,
        description: formData.description,
        type: formData.type,
        semester: formData.semester,
        department: formData.department,
        fileURL: fileURL,
        tags: formData.tags,
        downloads: 0,
        uploadedBy: {
          uid: userData.uid,
          name: userData.name,
          photoURL: userData.photoURL
        },
        uploadedAt: serverTimestamp()
      });

      toast.success('Resource shared successfully!');
      navigate('/browse');
    } catch (error) {
      console.error(error);
      toast.error('Something went wrong');
    } finally {
      setLoading(false);
      setUploadProgress(0);
    }
  };

  return (
    <div className="max-w-4xl mx-auto pb-20">
      <div className="mb-10">
        <h1 className="text-3xl font-bold dark:text-white">Share a Resource</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-2">Help your fellow students by uploading high-quality study materials.</p>
      </div>

      <div className="glass-card p-8 lg:p-12 rounded-[2.5rem] border-white/20">
        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input
              label="Resource Title"
              placeholder="e.g. Data Structures Full Notes"
              value={formData.title}
              onChange={(e) => setFormData({...formData, title: e.target.value})}
              required
            />
            <Input
              label="Subject Name"
              placeholder="e.g. Computer Architecture"
              value={formData.subject}
              onChange={(e) => setFormData({...formData, subject: e.target.value})}
              required
            />
          </div>

          <div>
            <label className="label-text">Description</label>
            <textarea
              rows="4"
              className="input-field py-4 resize-none"
              placeholder="Provide a brief description of what this resource covers..."
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
              required
            ></textarea>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="label-text">Department</label>
              <select
                className="input-field"
                value={formData.department}
                onChange={(e) => setFormData({...formData, department: e.target.value})}
              >
                {departments.map(d => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>
            <div>
              <label className="label-text">Semester</label>
              <select
                className="input-field"
                value={formData.semester}
                onChange={(e) => setFormData({...formData, semester: e.target.value})}
              >
                {semesters.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className="label-text">Resource Type</label>
              <select
                className="input-field"
                value={formData.type}
                onChange={(e) => setFormData({...formData, type: e.target.value})}
              >
                {types.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
          </div>

          {formData.type === 'External Link' ? (
            <Input
              label="External Link URL"
              placeholder="https://example.com/resource"
              icon={LinkIcon}
              value={formData.externalLink}
              onChange={(e) => setFormData({...formData, externalLink: e.target.value})}
              required
            />
          ) : (
            <div className="space-y-4">
              <label className="label-text">Upload File (Max 10MB)</label>
              <div className={`relative border-2 border-dashed rounded-[2rem] p-10 flex flex-col items-center justify-center transition-all ${file ? 'border-primary-500 bg-primary-50/30 dark:bg-primary-900/10' : 'border-slate-200 dark:border-slate-800 hover:border-primary-400'}`}>
                <input
                  type="file"
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  onChange={handleFileChange}
                  accept=".pdf,.doc,.docx,.ppt,.pptx"
                />
                {file ? (
                  <div className="text-center">
                    <div className="w-16 h-16 bg-primary-100 dark:bg-primary-900/30 rounded-2xl flex items-center justify-center text-primary-600 mx-auto mb-4">
                      <FileText size={32} />
                    </div>
                    <p className="font-semibold dark:text-white">{file.name}</p>
                    <p className="text-xs text-slate-500 mt-1">{(file.size / (1024 * 1024)).toFixed(2)} MB</p>
                    <button onClick={() => setFile(null)} className="mt-4 text-xs font-bold text-red-500 hover:underline">Remove File</button>
                  </div>
                ) : (
                  <div className="text-center">
                    <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-2xl flex items-center justify-center text-slate-400 mx-auto mb-4 group-hover:text-primary-500 transition-colors">
                      <Upload size={32} />
                    </div>
                    <p className="font-semibold dark:text-white">Click or drag to upload</p>
                    <p className="text-xs text-slate-500 mt-1">PDF, DOCX, or PPT up to 10MB</p>
                  </div>
                )}
              </div>
            </div>
          )}

          <div className="space-y-4">
            <label className="label-text">Tags (Press Enter to add)</label>
            <div className="input-field flex flex-wrap gap-2 items-center min-h-[56px] py-2">
              {formData.tags.map(tag => (
                <span key={tag} className="flex items-center gap-1 px-3 py-1 bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 text-sm font-semibold rounded-lg border border-primary-100 dark:border-primary-800">
                  {tag}
                  <button type="button" onClick={() => removeTag(tag)} className="hover:text-primary-800"><X size={14} /></button>
                </span>
              ))}
              <input
                type="text"
                className="flex-1 bg-transparent border-none outline-none text-sm placeholder:text-slate-400"
                placeholder={formData.tags.length === 0 ? "e.g. midsem, physics, unit1" : ""}
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyDown={handleAddTag}
              />
            </div>
          </div>

          <div className="pt-6">
            {loading && uploadProgress > 0 && (
              <div className="mb-6">
                <div className="flex justify-between text-sm mb-2">
                  <span className="font-medium dark:text-slate-300">Uploading...</span>
                  <span className="text-primary-600 font-bold">{Math.round(uploadProgress)}%</span>
                </div>
                <div className="w-full h-3 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${uploadProgress}%` }}
                    className="h-full bg-primary-600"
                  />
                </div>
              </div>
            )}

            <Button
              type="submit"
              className="w-full h-14 rounded-2xl text-lg"
              isLoading={loading}
              icon={CheckCircle2}
            >
              Post Resource
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UploadResource;
