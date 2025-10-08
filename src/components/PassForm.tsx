import { useState, useEffect } from 'react';
import { X, Save } from 'lucide-react';
import { RoyaltyPass } from '../types/RoyaltyPass';
import { storageUtils } from '../utils/storage';

interface PassFormProps {
  pass: RoyaltyPass | null;
  onClose: () => void;
  isEdit: boolean;
}

export default function PassForm({ pass, onClose, isEdit }: PassFormProps) {
  const [formData, setFormData] = useState<Partial<RoyaltyPass>>({
    passNumber: '',
    issueDateTime: new Date().toISOString().slice(0, 16),
    leaseHolder: '',
    villageSurveyNo: '',
    district: '',
    taluka: '',
    mineralName: '',
    initialQuantity: '',
    journeyStartDate: '',
    journeyEndDate: '',
    duration: '',
    distance: '',
    driverName: '',
    driverMobile: '',
    driverLicenceNo: '',
    vehicleTypeNumber: '',
    weighbridgeName: '',
    destinationAddress: '',
    sspNumber: '',
    leaseValidUpTo: '',
  });

  useEffect(() => {
    if (isEdit && pass) {
      setFormData(pass);
    } else {
      setFormData(prev => ({
        ...prev,
        passNumber: storageUtils.generatePassNumber()
      }));
    }
  }, [pass, isEdit]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const now = new Date().toISOString();

    if (isEdit && pass) {
      storageUtils.updatePass(pass.id, {
        ...formData as RoyaltyPass,
        id: pass.id,
        createdAt: pass.createdAt,
        updatedAt: now
      });
    } else {
      const newPass: RoyaltyPass = {
        ...formData as RoyaltyPass,
        id: crypto.randomUUID(),
        createdAt: now,
        updatedAt: now
      };
      storageUtils.addPass(newPass);
    }

    onClose();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-8">
      <div className="max-w-5xl mx-auto px-4">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="bg-gradient-to-r from-slate-800 to-slate-900 px-8 py-6 flex justify-between items-center">
            <div>
              <h2 className="text-2xl font-bold text-white mb-1">
                {isEdit ? 'Edit Royalty Pass' : 'Add New Royalty Pass'}
              </h2>
              <p className="text-slate-300">Fill in the details below</p>
            </div>
            <button
              onClick={onClose}
              className="text-white hover:bg-slate-700 p-2 rounded-lg transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Royalty Pass Number
                </label>
                <input
                  type="text"
                  name="passNumber"
                  value={formData.passNumber}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent outline-none bg-slate-50"
                  readOnly
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Issue Date & Time
                </label>
                <input
                  type="datetime-local"
                  name="issueDateTime"
                  value={formData.issueDateTime}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent outline-none"
                  required
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Lease Holder
                </label>
                <input
                  type="text"
                  name="leaseHolder"
                  value={formData.leaseHolder}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Village/Survey No
                </label>
                <input
                  type="text"
                  name="villageSurveyNo"
                  value={formData.villageSurveyNo}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  SSP Number
                </label>
                <input
                  type="text"
                  name="sspNumber"
                  value={formData.sspNumber}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  District
                </label>
                <input
                  type="text"
                  name="district"
                  value={formData.district}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Taluka
                </label>
                <input
                  type="text"
                  name="taluka"
                  value={formData.taluka}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Mineral Name (Grade)
                </label>
                <input
                  type="text"
                  name="mineralName"
                  value={formData.mineralName}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Initial Quantity (MT)
                </label>
                <input
                  type="text"
                  name="initialQuantity"
                  value={formData.initialQuantity}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Lease Valid Up To Date
                </label>
                <input
                  type="date"
                  name="leaseValidUpTo"
                  value={formData.leaseValidUpTo}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Journey Start Date
                </label>
                <input
                  type="datetime-local"
                  name="journeyStartDate"
                  value={formData.journeyStartDate}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Journey End Date
                </label>
                <input
                  type="datetime-local"
                  name="journeyEndDate"
                  value={formData.journeyEndDate}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Duration
                </label>
                <input
                  type="text"
                  name="duration"
                  value={formData.duration}
                  onChange={handleChange}
                  placeholder="e.g., 1 Day(s) 8 Hour(s) 0Minute(s)"
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Distance
                </label>
                <input
                  type="text"
                  name="distance"
                  value={formData.distance}
                  onChange={handleChange}
                  placeholder="e.g., 551 Km"
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Driver Name
                </label>
                <input
                  type="text"
                  name="driverName"
                  value={formData.driverName}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Driver Mobile Number
                </label>
                <input
                  type="tel"
                  name="driverMobile"
                  value={formData.driverMobile}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Driver's Licence No
                </label>
                <input
                  type="text"
                  name="driverLicenceNo"
                  value={formData.driverLicenceNo}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Vehicle Type/Number
                </label>
                <input
                  type="text"
                  name="vehicleTypeNumber"
                  value={formData.vehicleTypeNumber}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Weighbridge Name
                </label>
                <input
                  type="text"
                  name="weighbridgeName"
                  value={formData.weighbridgeName}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent outline-none"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Destination / Address
                </label>
                <textarea
                  name="destinationAddress"
                  value={formData.destinationAddress}
                  onChange={handleChange}
                  rows={3}
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent outline-none resize-none"
                />
              </div>
            </div>

            <div className="flex gap-4 mt-8">
              <button
                type="submit"
                className="flex-1 flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-900 text-white px-6 py-3 rounded-lg font-medium transition-colors shadow-lg hover:shadow-xl"
              >
                <Save className="w-5 h-5" />
                {isEdit ? 'Update Pass' : 'Save Pass'}
              </button>
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-3 border-2 border-slate-300 hover:border-slate-400 text-slate-700 rounded-lg font-medium transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
