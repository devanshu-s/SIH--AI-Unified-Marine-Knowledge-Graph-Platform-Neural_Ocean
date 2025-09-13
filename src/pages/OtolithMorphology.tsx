import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import Navigation from '../components/layout/Navigation';
import Sidebar from '../components/layout/Sidebar';
import { Microscope, Ruler, Camera, Brain } from 'lucide-react';

function OtolithMorphology() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [filters, setFilters] = useState({
    timeRange: 'Last 30 days',
    location: 'Global',
    dataType: 'All Data'
  });

  if (!user) {
    navigate('/login');
    return null;
  }

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleExport = (format: string) => {
    console.log(`Export ${format}`);
  };

  return (
    <div className="min-h-screen">
      <Navigation onLogout={handleLogout} />
      
      <div className="flex">
        <Sidebar 
          filters={filters} 
          onFiltersChange={setFilters}
          onExport={handleExport}
        />
        
        <main className="flex-1 p-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl font-bold text-white mb-2">Otolith Morphology</h1>
            <p className="text-gray-400 mb-8">Advanced otolith analysis for fish age determination and species identification</p>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {[
                { icon: <Microscope className="w-8 h-8" />, title: 'Microscopic Analysis', count: '3,247 Samples' },
                { icon: <Ruler className="w-8 h-8" />, title: 'Morphometric Data', count: '15 Parameters' },
                { icon: <Camera className="w-8 h-8" />, title: 'Image Processing', count: '8,930 Images' },
                { icon: <Brain className="w-8 h-8" />, title: 'Age Prediction', count: '92.8% Accuracy' }
              ].map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-xl p-6 text-center"
                >
                  <div className="text-purple-400 mb-4 flex justify-center">{item.icon}</div>
                  <h3 className="text-white font-semibold mb-2">{item.title}</h3>
                  <p className="text-gray-400">{item.count}</p>
                </motion.div>
              ))}
            </div>

            <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-xl p-8 text-center">
              <Microscope className="w-16 h-16 text-purple-400 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-white mb-4">Otolith Analysis Platform</h2>
              <p className="text-gray-300 mb-6">
                AI-powered otolith morphology analysis for accurate fish age determination, 
                growth rate assessment, and species identification through advanced image processing.
              </p>
              <button className="bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-400 hover:to-indigo-500 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300">
                Start Analysis
              </button>
            </div>
          </motion.div>
        </main>
      </div>
    </div>
  );
}

export default OtolithMorphology;