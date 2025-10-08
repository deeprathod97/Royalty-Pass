import { useEffect, useRef } from 'react';
import { X, Printer } from 'lucide-react';
import JsBarcode from 'jsbarcode';
import { RoyaltyPass } from '../types/RoyaltyPass';

interface PassPrintProps {
  pass: RoyaltyPass;
  onClose: () => void;
}

export default function PassPrint({ pass, onClose }: PassPrintProps) {
  const barcodeRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (barcodeRef.current) {
      try {
        JsBarcode(barcodeRef.current, pass.passNumber, {
          format: 'CODE128',
          width: 2,
          height: 60,
          displayValue: false,
          margin: 0,
        });
      } catch (error) {
        console.error('Barcode generation error:', error);
      }
    }
  }, [pass.passNumber]);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-slate-100">
      <div className="max-w-7xl mx-auto p-4">
        <div className="bg-white rounded-lg shadow-xl mb-4 p-4 print:hidden">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-bold text-slate-800">Print Preview</h2>
            <div className="flex gap-2">
              <button
                onClick={handlePrint}
                className="flex items-center gap-2 bg-slate-800 hover:bg-slate-900 text-white px-4 py-2 rounded-lg transition-colors"
              >
                <Printer className="w-5 h-5" />
                Print
              </button>
              <button
                onClick={onClose}
                className="flex items-center gap-2 border-2 border-slate-300 hover:border-slate-400 text-slate-700 px-4 py-2 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
                Close
              </button>
            </div>
          </div>
        </div>

        <div className="bg-white shadow-2xl print:shadow-none official-pass" id="printable">
          <div className="border-2 border-[#111]">
            <div className="grid grid-cols-2 border-b-2 border-[#111]">
              <div className="border-r-2 border-[#111] py-4 px-6 flex items-center justify-center bg-[#f7f7f7]">
                <div className="text-center">
                  <h1 className="text-xl font-black uppercase tracking-tight text-[#111] mb-1 header-title">
                    Royalty Pass - Geology And Mining
                  </h1>
                  <p className="text-xs font-bold tracking-wide text-[#333] uppercase">Copy For : Vehicle Driver</p>
                </div>
              </div>
              <div className="py-4 px-6 flex flex-col items-center justify-center bg-[#f7f7f7]">
                <p className="text-xs font-bold mb-2 text-[#333] uppercase tracking-wide">Royalty Pass No.</p>
                <p className="text-lg font-black mb-3 text-[#111] pass-number">{pass.passNumber}</p>
                <svg ref={barcodeRef} className="barcode" />
              </div>
            </div>

            <div className="border-b border-[#111] py-2 px-3 bg-white">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-[#111]">Issue - Print 1</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-[#111]">
                    {new Date(pass.issueDateTime).toLocaleDateString('en-GB')} {new Date(pass.issueDateTime).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true })}
                  </span>
                </div>
              </div>
            </div>

            <table className="w-full border-collapse official-table">
              <tbody>
                <tr>
                  <td className="border-r border-b border-[#111] py-2 px-3 font-bold text-xs w-1/4 bg-[#f7f7f7] text-[#111]">Lease Holder :</td>
                  <td className="border-b border-[#111] py-2 px-3 text-xs text-[#111]" colSpan={3}>{pass.leaseHolder}</td>
                </tr>

                <tr>
                  <td className="border-r border-b border-[#111] py-2 px-3 font-bold text-xs bg-[#f7f7f7] text-[#111]">Issue Date & Time :</td>
                  <td className="border-r border-b border-[#111] py-2 px-3 text-xs text-[#111]">
                    {new Date(pass.issueDateTime).toLocaleDateString('en-GB')} {new Date(pass.issueDateTime).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true })}
                  </td>
                  <td className="border-r border-b border-[#111] py-2 px-3 font-bold text-xs bg-[#f7f7f7] text-[#111]">SSP Number :</td>
                  <td className="border-b border-[#111] py-2 px-3 text-xs text-[#111]">{pass.sspNumber}</td>
                </tr>

                <tr>
                  <td className="border-r border-b border-[#111] py-2 px-3 font-bold text-xs bg-[#f7f7f7] text-[#111]">Village/Survey No :</td>
                  <td className="border-r border-b border-[#111] py-2 px-3 text-xs text-[#111]">{pass.villageSurveyNo}</td>
                  <td className="border-r border-b border-[#111] py-2 px-3 font-bold text-xs bg-[#f7f7f7] text-[#111]">Lease Valid Up To Date :</td>
                  <td className="border-b border-[#111] py-2 px-3 text-xs text-[#111]">{pass.leaseValidUpTo ? new Date(pass.leaseValidUpTo).toLocaleDateString('en-GB') : ''}</td>
                </tr>

                <tr>
                  <td className="border-r border-b border-[#111] py-2 px-3 font-bold text-xs bg-[#f7f7f7] text-[#111]">District :</td>
                  <td className="border-r border-b border-[#111] py-2 px-3 text-xs text-[#111]">{pass.district}</td>
                  <td className="border-r border-b border-[#111] py-2 px-3 font-bold text-xs bg-[#f7f7f7] text-[#111]">Taluka :</td>
                  <td className="border-b border-[#111] py-2 px-3 text-xs text-[#111]">{pass.taluka}</td>
                </tr>

                <tr>
                  <td className="border-r border-b border-[#111] py-2 px-3 font-bold text-xs bg-[#f7f7f7] text-[#111]">Mineral Name (Grade):</td>
                  <td className="border-r border-b border-[#111] py-2 px-3 text-xs text-[#111]">{pass.mineralName}</td>
                  <td className="border-r border-b border-[#111] py-2 px-3 font-bold text-xs bg-[#f7f7f7] text-[#111]">Initial Quantity(MT):</td>
                  <td className="border-b border-[#111] py-2 px-3 text-xs text-[#111]">{pass.initialQuantity}</td>
                </tr>

                <tr>
                  <td className="border-r border-b border-[#111] py-2 px-3 font-bold text-xs bg-[#f7f7f7] text-[#111]">Journey Start Date:</td>
                  <td className="border-r border-b border-[#111] py-2 px-3 text-xs text-[#111]">
                    {pass.journeyStartDate ? new Date(pass.journeyStartDate).toLocaleString('en-GB') : ''}
                  </td>
                  <td className="border-r border-b border-[#111] py-2 px-3 font-bold text-xs bg-[#f7f7f7] text-[#111]">Journey End Date:</td>
                  <td className="border-b border-[#111] py-2 px-3 text-xs text-[#111]">
                    {pass.journeyEndDate ? new Date(pass.journeyEndDate).toLocaleString('en-GB') : ''}
                  </td>
                </tr>

                <tr>
                  <td className="border-r border-b border-[#111] py-2 px-3 font-bold text-xs bg-[#f7f7f7] text-[#111]">Distance :</td>
                  <td className="border-r border-b border-[#111] py-2 px-3 text-xs text-[#111]">{pass.distance}</td>
                  <td className="border-r border-b border-[#111] py-2 px-3 font-bold text-xs bg-[#f7f7f7] text-[#111]">Duration :</td>
                  <td className="border-b border-[#111] py-2 px-3 text-xs text-[#111]">{pass.duration}</td>
                </tr>

                <tr>
                  <td className="border-r border-b border-[#111] py-2 px-3 font-bold text-xs bg-[#f7f7f7] text-[#111]">Driver Name :</td>
                  <td className="border-r border-b border-[#111] py-2 px-3 text-xs text-[#111]">{pass.driverName}</td>
                  <td className="border-r border-b border-[#111] py-2 px-3 font-bold text-xs bg-[#f7f7f7] text-[#111]">Driver's Licence No :</td>
                  <td className="border-b border-[#111] py-2 px-3 text-xs text-[#111]">{pass.driverLicenceNo}</td>
                </tr>

                <tr>
                  <td className="border-r border-b border-[#111] py-2 px-3 font-bold text-xs bg-[#f7f7f7] text-[#111]">Driver Mobile Number :</td>
                  <td className="border-r border-b border-[#111] py-2 px-3 text-xs text-[#111]">{pass.driverMobile}</td>
                  <td className="border-r border-b border-[#111] py-2 px-3 font-bold text-xs bg-[#f7f7f7] text-[#111]">Veh Type/Number :</td>
                  <td className="border-b border-[#111] py-2 px-3 text-xs text-[#111]">{pass.vehicleTypeNumber}</td>
                </tr>

                <tr>
                  <td className="border-r border-b border-[#111] py-2 px-3 font-bold text-xs bg-[#f7f7f7] text-[#111]">Weighbridge Name :</td>
                  <td className="border-b border-[#111] py-2 px-3 text-xs text-[#111]" colSpan={3}>{pass.weighbridgeName}</td>
                </tr>

                <tr>
                  <td className="border-r border-[#111] py-2 px-3 font-bold text-xs bg-[#f7f7f7] text-[#111]">Destination / Address :</td>
                  <td className="py-2 px-3 text-xs text-[#111]" colSpan={3}>{pass.destinationAddress}</td>
                </tr>
              </tbody>
            </table>

            <div className="border-t-2 border-[#111] py-2 px-3 text-center bg-[#f7f7f7]">
              <p className="text-[10px] font-medium text-[#333]">
                Commissioner of Geology & Mining, Gujarat | Developed & Supported by: (n)Code Solutions.
              </p>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=Inter:wght@400;600;700;800&family=Roboto+Mono:wght@500&display=swap');

        .official-pass {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
          color: #111;
          -webkit-print-color-adjust: exact;
          print-color-adjust: exact;
        }

        .header-title {
          font-family: 'Playfair Display', Georgia, serif;
          font-weight: 900;
          letter-spacing: -0.5px;
          line-height: 1.2;
        }

        .pass-number {
          font-family: 'Roboto Mono', 'Courier New', monospace;
          font-weight: 500;
          letter-spacing: 0.5px;
        }

        .official-table {
          font-size: 12px;
          line-height: 1.4;
        }

        .official-table td {
          vertical-align: top;
        }

        @media print {
          body {
            margin: 0;
            padding: 0;
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
          }

          @page {
            margin: 0.5cm;
            size: A4 landscape;
          }

          .print\\:hidden {
            display: none !important;
          }

          .print\\:shadow-none {
            box-shadow: none !important;
          }

          .official-pass {
            box-shadow: none;
            max-width: 100%;
          }

          * {
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
          }
        }
      `}</style>
    </div>
  );
}
