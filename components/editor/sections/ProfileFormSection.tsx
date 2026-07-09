import { useState, useRef, type ChangeEvent } from 'react';
import type { CvData } from '../../../types/cv';
import type { CvFormFieldErrors } from '@/lib/validation/cvFormValidation';
import { FormField, TextArea, TextInput } from '../FormField';
import { uploadProfileImage } from '../../../services/uploadService';

interface ProfileFormSectionProps {
  data: CvData;
  onChange: (updater: (current: CvData) => CvData) => void;
  errors?: Pick<CvFormFieldErrors, 'fullName'>;
}

export function ProfileFormSection({
  data,
  onChange,
  errors,
}: ProfileFormSectionProps) {
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  async function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setUploadError(null);

    try {
      const result = await uploadProfileImage(file);
      onChange((current) => ({
        ...current,
        profileImage: result.url,
      }));
    } catch (error) {
      setUploadError(
        error instanceof Error ? error.message : 'Failed to upload image',
      );
    } finally {
      setUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  }

  return (
    <div className="space-y-4">
      <FormField label="Full name" error={errors?.fullName}>
        <TextInput
          value={data.fullName}
          hasError={Boolean(errors?.fullName)}
          onChange={(event) =>
            onChange((current) => ({
              ...current,
              fullName: event.target.value,
            }))
          }
        />
      </FormField>

      <FormField label="Job title">
        <TextInput
          value={data.jobTitle}
          onChange={(event) =>
            onChange((current) => ({
              ...current,
              jobTitle: event.target.value,
            }))
          }
        />
      </FormField>

      <FormField label="Profile image">
        <div className="space-y-2">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={(event) => void handleFileChange(event)}
            className="block w-full text-sm text-gray-600"
          />
          <p className="text-xs text-gray-500">
            Upload JPEG, PNG, or WebP (max 2 MB)
          </p>
          {uploading ? (
            <p className="text-xs text-gray-500">Uploading...</p>
          ) : null}
          {uploadError ? (
            <p className="text-xs text-red-600">{uploadError}</p>
          ) : null}
          {data.profileImage ? (
            <img
              src={data.profileImage}
              alt="Profile preview"
              className="h-20 w-20 rounded-full object-cover"
            />
          ) : null}
        </div>
      </FormField>

      <FormField label="Profile image URL (optional)">
        <TextInput
          value={data.profileImage ?? ''}
          placeholder="https://... or /api/uploads/..."
          onChange={(event) =>
            onChange((current) => ({
              ...current,
              profileImage: event.target.value || null,
            }))
          }
        />
      </FormField>

      <FormField label="Profile summary">
        <TextArea
          value={data.profile}
          onChange={(event) =>
            onChange((current) => ({
              ...current,
              profile: event.target.value,
            }))
          }
        />
      </FormField>
    </div>
  );
}
