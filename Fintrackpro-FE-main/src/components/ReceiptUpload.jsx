
import React, { useState } from 'react';
import { Upload, Image as ImageIcon, X } from 'lucide-react';

export function ReceiptUpload({onChange}) {
  const [preview, setPreview] = useState(null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result);
         if (onChange) onChange(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const clearPreview = () => {
    setPreview(null);
    if (onChange) onChange(null);
  };

  return (
    <div className="mt-2">
      <label className="block text-xs font-bold text-slate-700 mb-1.5">Receipt (Optional)</label>
      
      {!preview ?
      <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-slate-200 rounded-xl cursor-pointer hover:border-mint-400 hover:bg-mint-50 transition-all group">
          <div className="flex flex-col items-center justify-center pt-5 pb-6">
            <div className="p-2 bg-slate-100 rounded-full mb-2 group-hover:bg-white transition-colors">
              <Upload className="w-5 h-5 text-slate-400 group-hover:text-mint-500" />
            </div>
            <p className="text-xs text-slate-500 font-medium">Click to upload receipt</p>
          </div>
          <input type="file" className="hidden" accept="image/*" onChange={handleFileChange} />
        </label> :

      <div className="relative w-full h-32 rounded-xl overflow-hidden border border-slate-200 group">
          <img src={preview} alt="Receipt preview" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <button
            type="button"
            onClick={clearPreview}
            className="p-2 bg-white rounded-full text-coral-500 hover:bg-coral-50 transition-colors">

              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      }
    </div>);

}