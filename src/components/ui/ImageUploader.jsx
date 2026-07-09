import { useState, useRef } from 'react';
import { ref, uploadBytesResumable, getDownloadURL } from 'firebase/storage';
import { storage } from '../../lib/firebase';
import { Upload, X, Image as ImageIcon, Loader, AlertTriangle } from 'lucide-react';

export default function ImageUploader({ label = 'Cover Image', value, onChange, folder = 'thumbnails' }) {
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [dragOver, setDragOver] = useState(false);
  const [error, setError] = useState('');
  const fileInputRef = useRef(null);

  const handleUpload = (file) => {
    if (!file) return;
    setError('');

    // Validate file type
    if (!file.type.startsWith('image/')) {
      setError('Please upload an image file (PNG, JPG, WebP, etc.)');
      return;
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      setError('Image must be smaller than 5MB');
      return;
    }

    setUploading(true);
    setProgress(0);

    const fileName = `${folder}/${Date.now()}_${file.name.replace(/[^a-zA-Z0-9._-]/g, '')}`;
    const storageRef = ref(storage, fileName);
    const uploadTask = uploadBytesResumable(storageRef, file);

    uploadTask.on(
      'state_changed',
      (snapshot) => {
        const pct = Math.round((snapshot.bytesTransferred / snapshot.totalBytes) * 100);
        setProgress(pct);
      },
      (err) => {
        console.error('Upload error:', err);
        let msg = 'Upload failed. ';
        if (err.code === 'storage/unauthorized') {
          msg += 'You are not authorized. Make sure Firebase Storage is enabled and rules are deployed.';
        } else if (err.code === 'storage/canceled') {
          msg += 'Upload was cancelled.';
        } else if (err.code === 'storage/unknown') {
          msg += 'Unknown error occurred. Check if Firebase Storage is enabled in your Firebase Console.';
        } else if (err.code === 'storage/bucket-not-found') {
          msg += 'Storage bucket not found. Enable Firebase Storage in the Firebase Console.';
        } else {
          msg += err.message || 'Please try again.';
        }
        setError(msg);
        setUploading(false);
      },
      async () => {
        try {
          const url = await getDownloadURL(uploadTask.snapshot.ref);
          onChange(url);
          setUploading(false);
          setProgress(0);
          setError('');
        } catch (err) {
          console.error('Get URL error:', err);
          setError('File uploaded but failed to get URL: ' + err.message);
          setUploading(false);
        }
      }
    );
  };

  const handleFileChange = (e) => {
    handleUpload(e.target.files[0]);
    e.target.value = '';
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    handleUpload(e.dataTransfer.files[0]);
  };

  const handleRemove = () => {
    onChange('');
    setError('');
  };

  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-sm font-semibold text-[var(--text-secondary)] font-heading">
        {label}
      </label>

      {/* Error banner */}
      {error && (
        <div className="flex items-start gap-2 p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-400 text-xs leading-relaxed">
          <AlertTriangle size={16} className="shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      {value ? (
        /* Preview */
        <div className="relative group rounded-xl overflow-hidden border-2 border-[var(--border-color)] bg-[var(--bg-tertiary)]">
          <img
            src={value}
            alt="Thumbnail preview"
            className="w-full h-48 object-cover"
          />
          <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="px-4 py-2 bg-white/90 text-gray-900 rounded-lg text-sm font-semibold hover:bg-white transition-colors"
            >
              Replace
            </button>
            <button
              type="button"
              onClick={handleRemove}
              className="p-2 bg-red-500/90 text-white rounded-lg hover:bg-red-600 transition-colors"
            >
              <X size={18} />
            </button>
          </div>
        </div>
      ) : (
        /* Upload area */
        <div
          onClick={() => !uploading && fileInputRef.current?.click()}
          onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
          onDragLeave={() => setDragOver(false)}
          onDrop={handleDrop}
          className={`relative flex flex-col items-center justify-center h-48 rounded-xl border-2 border-dashed cursor-pointer transition-all duration-200 ${
            dragOver
              ? 'border-primary-500 bg-primary-500/5 scale-[1.02]'
              : 'border-[var(--border-color)] hover:border-primary-400 hover:bg-primary-500/5 bg-[var(--bg-tertiary)]'
          } ${uploading ? 'pointer-events-none' : ''}`}
        >
          {uploading ? (
            <div className="flex flex-col items-center gap-3">
              <Loader size={32} className="text-primary-500 animate-spin" />
              <div className="w-40 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-primary-500 to-purple-500 rounded-full transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <span className="text-sm text-[var(--text-secondary)] font-medium">{progress}% uploaded</span>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-2 text-center px-4">
              <div className="w-14 h-14 rounded-xl bg-primary-500/10 flex items-center justify-center mb-1">
                <Upload size={24} className="text-primary-500" />
              </div>
              <span className="text-sm font-semibold text-[var(--text-primary)]">
                Click to upload or drag & drop
              </span>
              <span className="text-xs text-[var(--text-tertiary)]">
                PNG, JPG, WebP up to 5MB
              </span>
            </div>
          )}
        </div>
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
      />
    </div>
  );
}
