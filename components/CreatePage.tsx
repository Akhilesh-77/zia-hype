import React, { useState, useEffect } from 'react';
import { Bot, Theme } from '../types';
import ImageIcon from './icons/ImageIcon';

interface CreatePageProps {
  onSaveBot: (newBot: Omit<Bot, 'id'> & { id?: string }) => void;
  botToEdit?: Bot | null;
  onCancel: () => void;
  theme: Theme;
}

const FileInput: React.FC<{ label: string; required?: boolean; accept: string; preview: string | null; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void }> = ({ label, required = false, accept, preview, onChange }) => (
    <div className="flex flex-col items-center space-y-2">
        <label className="text-sm font-medium">
            {label} {required && <span className="text-red-500">*</span>}
        </label>
        <div className="w-24 h-24 border-2 border-dashed border-purple-300 rounded-lg flex items-center justify-center bg-purple-50/50 relative overflow-hidden">
            {preview ? (
                <img src={preview} alt="Preview" className="w-full h-full object-cover" />
            ) : (
                <ImageIcon />
            )}
            <input
                type="file"
                accept={accept}
                onChange={onChange}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />
        </div>
    </div>
);

const CreatePage: React.FC<CreatePageProps> = ({ onSaveBot, botToEdit, onCancel, theme }) => {
  const [name, setName] = useState('');
  const [storyIdea, setStoryIdea] = useState('');
  const [description, setDescription] = useState('');
  const [photo, setPhoto] = useState<string | null>(null);
  const [gif, setGif] = useState<string | null>(null);
  const [chatBackground, setChatBackground] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  
  const isEditMode = !!botToEdit;

  useEffect(() => {
    if (botToEdit) {
      setName(botToEdit.name);
      setStoryIdea(botToEdit.storyIdea);
      setDescription(botToEdit.description);
      setPhoto(botToEdit.photo);
      setGif(botToEdit.gif || null);
      setChatBackground(botToEdit.chatBackground || null);
    }
  }, [botToEdit]);

  const fileToBase64 = (file: File): Promise<string> => {
      return new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.readAsDataURL(file);
          reader.onload = () => resolve(reader.result as string);
          reader.onerror = (error) => reject(error);
      });
  };
  
  const handleFileChange = (setter: React.Dispatch<React.SetStateAction<string | null>>) => async (e: React.ChangeEvent<HTMLInputElement>) => {
      if (e.target.files && e.target.files[0]) {
          const base64 = await fileToBase64(e.target.files[0]);
          setter(base64);
      }
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!name) newErrors.name = "Bot Name is required";
    if (!storyIdea) newErrors.storyIdea = "Story Idea is required";
    if (!description) newErrors.description = "Description is required";
    if (!photo) newErrors.photo = "Bot Photo is required";
    if (!chatBackground) newErrors.chatBackground = "Chat Background is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onSaveBot({
        id: botToEdit?.id,
        name,
        storyIdea,
        description,
        photo: photo!,
        chatBackground: chatBackground!,
        gif: gif || undefined,
      });
    }
  };

  const formClasses = {
      light: 'bg-white/60 text-gray-700',
      dark: 'bg-gray-800/50 text-gray-300',
      pink: 'bg-white/30 text-gray-700',
  }[theme];
  
  const inputClasses = {
      light: 'bg-white/70 border-gray-300 focus:ring-pink-500 focus:border-pink-500',
      dark: 'bg-gray-900/50 border-gray-600 focus:ring-pink-400 focus:border-pink-400 text-white',
      pink: 'bg-white/50 border-purple-300 focus:ring-purple-500 focus:border-purple-500',
  }[theme];

  return (
    <div className="px-4 pb-8">
      <h2 className="text-3xl font-bold text-center mb-6">{isEditMode ? 'Edit Your Bot' : 'Create Your Bot'}</h2>
      <form onSubmit={handleSubmit} className={`max-w-md mx-auto p-6 rounded-2xl shadow-lg space-y-6 backdrop-blur-sm transition-colors duration-400 ${formClasses}`}>
        <div className="grid grid-cols-3 gap-4 text-center">
            <FileInput label="Bot Photo" required accept="image/png, image/jpeg" preview={photo} onChange={handleFileChange(setPhoto)} />
            <FileInput label="Bot GIF" accept="image/gif" preview={gif} onChange={handleFileChange(setGif)} />
            <FileInput label="Chat BG (9:16)" required accept="image/png, image/jpeg" preview={chatBackground} onChange={handleFileChange(setChatBackground)} />
        </div>
        {errors.photo && <p className="text-red-500 text-xs text-center -mt-4">{errors.photo}</p>}
        {errors.chatBackground && <p className="text-red-500 text-xs text-center -mt-4">{errors.chatBackground}</p>}

        <div>
          <label htmlFor="name" className="block text-sm font-medium">Bot Name <span className="text-red-500">*</span></label>
          <input type="text" id="name" value={name} onChange={e => setName(e.target.value)} className={`mt-1 block w-full rounded-md shadow-sm transition-colors duration-400 ${inputClasses}`}/>
          {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="storyIdea" className="block text-sm font-medium">Story Idea<span className="text-red-500">*</span></label>
          <input type="text" id="storyIdea" value={storyIdea} onChange={e => setStoryIdea(e.target.value)} className={`mt-1 block w-full rounded-md shadow-sm transition-colors duration-400 ${inputClasses}`}/>
          {errors.storyIdea && <p className="text-red-500 text-xs mt-1">{errors.storyIdea}</p>}
        </div>
        <div>
          <label htmlFor="description" className="block text-sm font-medium">Description <span className="text-red-500">*</span></label>
          <textarea id="description" value={description} onChange={e => setDescription(e.target.value)} rows={3} className={`mt-1 block w-full rounded-md shadow-sm transition-colors duration-400 ${inputClasses}`}></textarea>
          {errors.description && <p className="text-red-500 text-xs mt-1">{errors.description}</p>}
        </div>
        <div className="flex space-x-4">
            <button type="button" onClick={onCancel} className="w-1/3 bg-gray-300/50 text-gray-800 font-bold py-3 px-4 rounded-lg shadow-md hover:bg-gray-300/80 transform transition duration-300 ease-in-out">
                Cancel
            </button>
            <button type="submit" className="w-2/3 bg-gradient-to-r from-pink-500 to-purple-500 text-white font-bold py-3 px-4 rounded-lg shadow-md hover:scale-105 transform transition-transform duration-300 ease-in-out">
                {isEditMode ? 'Update Bot' : 'Create Bot'}
            </button>
        </div>
      </form>
    </div>
  );
};

export default CreatePage;