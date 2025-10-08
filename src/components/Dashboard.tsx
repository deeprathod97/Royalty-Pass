import { useState, useEffect } from 'react';
import { Plus, Search, Edit, Printer, Trash2 } from 'lucide-react';
import { RoyaltyPass } from '../types/RoyaltyPass';
import { storageUtils } from '../utils/storage';
import PassForm from './PassForm';
import PassPrint from './PassPrint';

export default function Dashboard() {
  const [passes, setPasses] = useState<RoyaltyPass[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [showPrint, setShowPrint] = useState(false);
  const [selectedPass, setSelectedPass] = useState<RoyaltyPass | null>(null);
  const [editMode, setEditMode] = useState(false);

  useEffect(() => {
    loadPasses();
  }, []);

  const loadPasses = () => {
    const allPasses = storageUtils.getAllPasses();
    setPasses(allPasses);
  };

  const handleAddNew = () => {
    setSelectedPass(null);
    setEditMode(false);
    setShowForm(true);
  };

  const handleEdit = (pass: RoyaltyPass) => {
    setSelectedPass(pass);
    setEditMode(true);
    setShowForm(true);
  };

  const handlePrint = (pass: RoyaltyPass) => {
    setSelectedPass(pass);
    setShowPrint(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this pass?')) {
      storageUtils.deletePass(id);
      loadPasses();
    }
  };

  const handleFormClose = () => {
    setShowForm(false);
    setSelectedPass(null);
    setEditMode(false);
    loadPasses();
  };

  const handlePrintClose = () => {
    setShowPrint(false);
    setSelectedPass(null);
  };

  const filteredPasses = passes.filter(pass =>
    pass.passNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
    pass.leaseHolder.toLowerCase().includes(searchTerm.toLowerCase()) ||
    pass.driverName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (showForm) {
    return <PassForm pass={selectedPass} onClose={handleFormClose} isEdit={editMode} />;
  }

  if (showPrint && selectedPass) {
    return <PassPrint pass={selectedPass} onClose={handlePrintClose} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="bg-gradient-to-r from-slate-800 to-slate-900 px-8 py-6">
            <h1 className="text-3xl font-bold text-white mb-2">Royalty Pass Management</h1>
            <p className="text-slate-300">Geology And Mining Department</p>
          </div>

          <div className="p-8">
            <div className="flex flex-col md:flex-row gap-4 mb-6">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search by pass number, lease holder, or driver name..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent outline-none transition-all"
                />
              </div>
              <button
                onClick={handleAddNew}
                className="flex items-center gap-2 bg-slate-800 hover:bg-slate-900 text-white px-6 py-3 rounded-lg font-medium transition-colors shadow-lg hover:shadow-xl"
              >
                <Plus className="w-5 h-5" />
                Add New Pass
              </button>
            </div>

            {filteredPasses.length === 0 ? (
              <div className="text-center py-16 text-slate-500">
                <p className="text-lg mb-2">No royalty passes found</p>
                <p className="text-sm">Click "Add New Pass" to create your first pass</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-slate-50 border-b-2 border-slate-200">
                    <tr>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">Pass Number</th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">Lease Holder</th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">Driver Name</th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">Vehicle Number</th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">Issue Date</th>
                      <th className="px-4 py-3 text-center text-sm font-semibold text-slate-700">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {filteredPasses.map((pass) => (
                      <tr key={pass.id} className="hover:bg-slate-50 transition-colors">
                        <td className="px-4 py-4 text-sm font-medium text-slate-900">{pass.passNumber}</td>
                        <td className="px-4 py-4 text-sm text-slate-600">{pass.leaseHolder}</td>
                        <td className="px-4 py-4 text-sm text-slate-600">{pass.driverName}</td>
                        <td className="px-4 py-4 text-sm text-slate-600">{pass.vehicleTypeNumber}</td>
                        <td className="px-4 py-4 text-sm text-slate-600">
                          {new Date(pass.issueDateTime).toLocaleString()}
                        </td>
                        <td className="px-4 py-4">
                          <div className="flex items-center justify-center gap-2">
                            <button
                              onClick={() => handleEdit(pass)}
                              className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                              title="Edit"
                            >
                              <Edit className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handlePrint(pass)}
                              className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                              title="Print"
                            >
                              <Printer className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleDelete(pass.id)}
                              className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                              title="Delete"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
