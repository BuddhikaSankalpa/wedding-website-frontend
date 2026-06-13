import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Upload, X, ImagePlus, Loader2, Save, ArrowLeft, Star } from 'lucide-react';
import api from '../../lib/axios';
import { uploadImage, uploadMultipleImages } from '../../lib/uploadImage';

const CATEGORIES = ['Jewelry', 'Hotels', 'Photographers', 'Bride Dressing', 'Poruwa', 'Invitations', 'Cakes', 'Other'];
const SRI_LANKA_LOCATIONS = ['Colombo', 'Kandy', 'Galle', 'Negombo', 'Matara', 'Kurunegala', 'Anuradhapura', 'Jaffna', 'Trincomalee', 'Badulla', 'Other'];

const EMPTY_FORM = {
  businessName: '',
  category: '',
  location: '',
  description: '',
  startingPrice: '',
  coverImage: '',
  gallery: [],
  whatsappNumber: '',
  phoneNumber: '',
  email: '',
  websiteLink: '',
  isFeatured: false,
  isHidden: false,
};

const FormSection = ({ title, children }) => (
    <div className="bg-white rounded-2xl p-6 shadow-sm border mb-6" style={{ borderColor: 'var(--color-parchment)' }}>
      <h2 className="text-xl font-bold mb-5 pb-3 border-b" style={{ fontFamily: 'var(--font-serif)', color: 'var(--color-text-primary)', borderColor: 'var(--color-parchment)' }}>
        {title}
      </h2>
      {children}
    </div>
  );

  const Field = ({ label, required, children }) => (
    <div>
      <label className="block text-xs font-semibold mb-2 uppercase tracking-wider" style={{ color: 'var(--color-text-muted)' }}>
        {label} {required && <span style={{ color: '#EF4444' }}>*</span>}
      </label>
      {children}
    </div>
  );

const VendorForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const [form, setForm] = useState(EMPTY_FORM);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Image upload state
  const [coverPreview, setCoverPreview] = useState('');
  const [coverFile, setCoverFile] = useState(null);
  const [galleryFiles, setGalleryFiles] = useState([]);
  const [galleryPreviews, setGalleryPreviews] = useState([]);
  const [uploadingImages, setUploadingImages] = useState(false);

  useEffect(() => {
    if (isEdit) fetchVendor();
  }, [id]);

  const fetchVendor = async () => {
    setLoading(true);
    try {
      const res = await api.get(`/vendors/${id}`);
      const v = res.data.data;
      setForm({
        businessName: v.businessName || '',
        category: v.category || '',
        location: v.location || '',
        description: v.description || '',
        startingPrice: v.startingPrice || '',
        coverImage: v.coverImage || '',
        gallery: v.gallery || [],
        whatsappNumber: v.whatsappNumber || '',
        phoneNumber: v.phoneNumber || '',
        email: v.email || '',
        websiteLink: v.websiteLink || '',
        isFeatured: v.isFeatured || false,
        isHidden: v.isHidden || false,
      });
      if (v.coverImage) setCoverPreview(v.coverImage);
      if (v.gallery?.length) setGalleryPreviews(v.gallery);
    } catch (err) {
      setError('Failed to load vendor data.');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleCoverSelect = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setCoverFile(file);
    setCoverPreview(URL.createObjectURL(file));
  };

  const handleGallerySelect = (e) => {
    const files = Array.from(e.target.files);
    if (!files.length) return;
    setGalleryFiles((prev) => [...prev, ...files]);
    const newPreviews = files.map((f) => URL.createObjectURL(f));
    setGalleryPreviews((prev) => [...(form.gallery || []), ...prev, ...newPreviews]);
  };

  const removeGalleryImage = (index) => {
    const existingCount = form.gallery?.length || 0;
    if (index < existingCount) {
      // Remove from existing gallery URLs
      setForm((prev) => ({
        ...prev,
        gallery: prev.gallery.filter((_, i) => i !== index),
      }));
      setGalleryPreviews((prev) => prev.filter((_, i) => i !== index));
    } else {
      // Remove from new files
      const fileIndex = index - existingCount;
      setGalleryFiles((prev) => prev.filter((_, i) => i !== fileIndex));
      setGalleryPreviews((prev) => prev.filter((_, i) => i !== index));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setSaving(true);

    try {
      let finalCoverImage = form.coverImage;
      let finalGallery = [...(form.gallery || [])];

      // Upload cover image if new file selected
      if (coverFile) {
        setUploadingImages(true);
        finalCoverImage = await uploadImage(coverFile, 'vendors/covers');
      }

      // Upload new gallery images
      if (galleryFiles.length > 0) {
        setUploadingImages(true);
        const newUrls = await uploadMultipleImages(galleryFiles, 'vendors/gallery');
        finalGallery = [...finalGallery, ...newUrls];
      }

      setUploadingImages(false);

      const payload = {
        ...form,
        startingPrice: Number(form.startingPrice) || 0,
        coverImage: finalCoverImage,
        gallery: finalGallery,
      };

      if (isEdit) {
        await api.put(`/vendors/${id}`, payload);
        setSuccess('Vendor updated successfully!');
      } else {
        await api.post('/vendors', payload);
        setSuccess('Vendor created successfully!');
        setTimeout(() => navigate('/admin/vendors'), 1500);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save vendor. Please try again.');
    } finally {
      setSaving(false);
      setUploadingImages(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-64">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin mx-auto mb-3" style={{ color: 'var(--color-gold)' }} />
          <p style={{ color: 'var(--color-text-muted)' }}>Loading vendor data...</p>
        </div>
      </div>
    );
  }

  

  return (
    <div className="max-w-3xl">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <button onClick={() => navigate('/admin/vendors')}
                className="w-10 h-10 rounded-xl flex items-center justify-center border transition-all duration-200"
                style={{ borderColor: 'var(--color-parchment)', color: 'var(--color-text-muted)' }}>
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <p className="section-eyebrow mb-1">{isEdit ? 'Edit' : 'Add New'}</p>
          <h1 className="text-3xl font-bold" style={{ fontFamily: 'var(--font-serif)', color: 'var(--color-text-primary)' }}>
            {isEdit ? 'Edit Vendor' : 'Add Vendor'}
          </h1>
        </div>
      </div>

      {error && (
        <div className="mb-5 p-4 rounded-xl text-sm" style={{ background: '#FEE2E2', color: '#DC2626', border: '1px solid #FECACA' }}>
          {error}
        </div>
      )}
      {success && (
        <div className="mb-5 p-4 rounded-xl text-sm" style={{ background: '#F0FDF4', color: '#15803D', border: '1px solid #BBF7D0' }}>
          {success}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        {/* Core Info */}
        <FormSection title="Business Information">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <Field label="Business Name" required>
              <input
                type="text" name="businessName" value={form.businessName}
                onChange={handleChange} required className="input-elegant"
                placeholder="e.g. Chamara's Photography"
              />
            </Field>
            <Field label="Category" required>
              <select name="category" value={form.category} onChange={handleChange} required className="input-elegant cursor-pointer">
                <option value="">Select a category</option>
                {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </Field>
            <Field label="Location" required>
              <select name="location" value={form.location} onChange={handleChange} required className="input-elegant cursor-pointer">
                <option value="">Select a location</option>
                {SRI_LANKA_LOCATIONS.map((l) => <option key={l} value={l}>{l}</option>)}
              </select>
            </Field>
            <Field label="Starting Price (LKR)">
              <input
                type="number" name="startingPrice" value={form.startingPrice}
                onChange={handleChange} className="input-elegant"
                placeholder="e.g. 50000" min="0"
              />
            </Field>
            <div className="sm:col-span-2">
              <Field label="Description">
                <textarea
                  name="description" value={form.description}
                  onChange={handleChange} rows={4} className="input-elegant resize-none"
                  placeholder="Describe the vendor's services, experience, and what makes them special..."
                />
              </Field>
            </div>
          </div>
        </FormSection>

        {/* Media Upload */}
        <FormSection title="Images & Media">
          {/* Cover Image */}
          <div className="mb-6">
            <Field label="Cover Image">
              <div className="mt-2">
                {coverPreview ? (
                  <div className="relative w-full h-48 rounded-xl overflow-hidden group">
                    <img src={coverPreview} alt="Cover" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center gap-3">
                      <label className="cursor-pointer px-4 py-2 rounded-lg text-sm font-medium text-white"
                             style={{ background: 'var(--color-gold)' }}>
                        Change
                        <input type="file" accept="image/*" onChange={handleCoverSelect} className="hidden" />
                      </label>
                      <button type="button" onClick={() => { setCoverPreview(''); setCoverFile(null); setForm(p => ({ ...p, coverImage: '' })); }}
                              className="px-4 py-2 rounded-lg text-sm font-medium text-white bg-red-500">
                        Remove
                      </button>
                    </div>
                  </div>
                ) : (
                  <label className="flex flex-col items-center justify-center w-full h-40 rounded-xl cursor-pointer border-2 border-dashed transition-colors duration-200 hover:border-yellow-400"
                         style={{ borderColor: 'var(--color-parchment)', background: 'var(--color-cream)' }}>
                    <ImagePlus className="w-10 h-10 mb-3" style={{ color: 'var(--color-gold-light)' }} />
                    <p className="text-sm font-medium" style={{ color: 'var(--color-text-muted)' }}>Upload Cover Image</p>
                    <p className="text-xs mt-1" style={{ color: 'var(--color-text-muted)' }}>PNG, JPG, WEBP — max 10MB</p>
                    <input type="file" accept="image/*" onChange={handleCoverSelect} className="hidden" />
                  </label>
                )}
              </div>
            </Field>
          </div>

          {/* Gallery */}
          <Field label="Gallery Images">
            <div className="mt-2">
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-3 mb-3">
                {galleryPreviews.map((src, idx) => (
                  <div key={idx} className="relative rounded-xl overflow-hidden group" style={{ paddingTop: '100%' }}>
                    <img src={src} alt={`Gallery ${idx}`} className="absolute inset-0 w-full h-full object-cover" onError={e => { e.target.src = ''; }} />
                    <button
                      type="button"
                      onClick={() => removeGalleryImage(idx)}
                      className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-red-500 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
                <label className="rounded-xl border-2 border-dashed flex flex-col items-center justify-center cursor-pointer transition-colors duration-200 hover:border-yellow-400"
                       style={{ borderColor: 'var(--color-parchment)', paddingTop: '100%', position: 'relative' }}>
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-1">
                    <Upload className="w-6 h-6" style={{ color: 'var(--color-gold-light)' }} />
                    <span className="text-xs" style={{ color: 'var(--color-text-muted)' }}>Add</span>
                  </div>
                  <input type="file" accept="image/*" multiple onChange={handleGallerySelect} className="hidden" />
                </label>
              </div>
            </div>
          </Field>
        </FormSection>

        {/* Contact Info */}
        <FormSection title="Contact Information">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <Field label="WhatsApp Number">
              <input type="text" name="whatsappNumber" value={form.whatsappNumber}
                     onChange={handleChange} className="input-elegant" placeholder="+94 77 123 4567" />
            </Field>
            <Field label="Phone Number">
              <input type="text" name="phoneNumber" value={form.phoneNumber}
                     onChange={handleChange} className="input-elegant" placeholder="+94 11 234 5678" />
            </Field>
            <Field label="Email Address">
              <input type="email" name="email" value={form.email}
                     onChange={handleChange} className="input-elegant" placeholder="vendor@example.com" />
            </Field>
            <Field label="Website Link">
              <input type="url" name="websiteLink" value={form.websiteLink}
                     onChange={handleChange} className="input-elegant" placeholder="https://www.vendorwebsite.com" />
            </Field>
          </div>
        </FormSection>

        {/* Status */}
        <FormSection title="Listing Status">
          <div className="flex flex-wrap gap-6">
            <label className="flex items-center gap-3 cursor-pointer">
              <div className="relative">
                <input type="checkbox" name="isFeatured" checked={form.isFeatured} onChange={handleChange} className="sr-only" />
                <div className="w-11 h-6 rounded-full transition-colors duration-200"
                     style={{ background: form.isFeatured ? 'var(--color-gold)' : 'var(--color-parchment)' }}>
                  <div className="absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform duration-200"
                       style={{ transform: form.isFeatured ? 'translateX(20px)' : 'translateX(0)' }} />
                </div>
              </div>
              <div>
                <p className="font-medium text-sm flex items-center gap-1" style={{ color: 'var(--color-text-primary)' }}>
                  <Star className="w-4 h-4" style={{ color: 'var(--color-gold)' }} />
                  Featured Vendor
                </p>
                <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>Show in featured carousel on homepage</p>
              </div>
            </label>

            <label className="flex items-center gap-3 cursor-pointer">
              <div className="relative">
                <input type="checkbox" name="isHidden" checked={form.isHidden} onChange={handleChange} className="sr-only" />
                <div className="w-11 h-6 rounded-full transition-colors duration-200"
                     style={{ background: form.isHidden ? '#EF4444' : 'var(--color-parchment)' }}>
                  <div className="absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform duration-200"
                       style={{ transform: form.isHidden ? 'translateX(20px)' : 'translateX(0)' }} />
                </div>
              </div>
              <div>
                <p className="font-medium text-sm" style={{ color: 'var(--color-text-primary)' }}>Hide Vendor</p>
                <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>Temporarily remove from public listings</p>
              </div>
            </label>
          </div>
        </FormSection>

        {/* Submit */}
        <div className="flex gap-3">
          <button
            type="submit"
            disabled={saving}
            className="btn-gold px-8 py-3.5 rounded-xl flex items-center gap-2 text-sm"
          >
            {saving ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                {uploadingImages ? 'Uploading Images...' : 'Saving...'}
              </>
            ) : (
              <>
                <Save className="w-4 h-4" />
                {isEdit ? 'Update Vendor' : 'Create Vendor'}
              </>
            )}
          </button>
          <button
            type="button"
            onClick={() => navigate('/admin/vendors')}
            className="px-8 py-3.5 rounded-xl text-sm font-medium border transition-all duration-200"
            style={{ borderColor: 'var(--color-parchment)', color: 'var(--color-text-muted)' }}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default VendorForm;
