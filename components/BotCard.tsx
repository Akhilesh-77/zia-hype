import React from 'react';
import { Bot } from '../types';
import EditIcon from './icons/EditIcon';
import DeleteIcon from './icons/DeleteIcon';

interface BotCardProps {
  bot: Bot;
  onSelect: () => void;
  onEdit: () => void;
  onDelete: () => void;
}

const BotCard: React.FC<BotCardProps> = ({ bot, onSelect, onEdit, onDelete }) => {
  const cardImage = bot.gif || bot.photo;

  return (
    <div className="w-full h-[450px] bg-white/30 backdrop-blur-sm rounded-2xl shadow-lg overflow-hidden flex flex-col group transition-all duration-400 ease-in-out hover:shadow-2xl hover:scale-105">
      {/* Bot Image */}
      <div className="w-full h-1/2 overflow-hidden cursor-pointer" onClick={onSelect}>
        <img src={cardImage} alt={bot.name} className="w-full h-full object-cover transition-transform duration-400 group-hover:scale-110" />
      </div>
      
      {/* Info Section with Background */}
      <div 
        className="relative w-full h-1/2 flex flex-col p-4 text-white bg-cover bg-center"
        style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.7)), url(${bot.chatBackground})` }}
      >
        <div className="flex-1 cursor-pointer" onClick={onSelect}>
            <h3 className="text-xl font-bold truncate">{bot.name}</h3>
            <p className="text-sm opacity-90 mt-1 line-clamp-2">{bot.description}</p>
            <p className="text-xs opacity-70 mt-2 font-medium line-clamp-2">Story: {bot.storyIdea}</p>
        </div>
        
        {/* Action Buttons */}
        <div className="flex justify-end items-center space-x-2 pt-2">
            <button
              onClick={(e) => { e.stopPropagation(); onEdit(); }}
              className="p-2 rounded-full bg-white/20 hover:bg-white/40 transition-colors duration-300"
              aria-label={`Edit ${bot.name}`}
            >
                <EditIcon />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); onDelete(); }}
              className="p-2 rounded-full bg-red-500/50 hover:bg-red-500/80 transition-colors duration-300"
              aria-label={`Delete ${bot.name}`}
            >
                <DeleteIcon />
            </button>
        </div>
      </div>
    </div>
  );
};

export default BotCard;
