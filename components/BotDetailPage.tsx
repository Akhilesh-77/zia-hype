import React from 'react';
import { Bot, Theme } from '../types';
import BackIcon from './icons/BackIcon';

interface BotDetailPageProps {
  bot: Bot;
  onBack: () => void;
  theme: Theme;
}

const BotDetailPage: React.FC<BotDetailPageProps> = ({ bot, onBack, theme }) => {
  return (
    <div className="relative h-full w-full max-w-md mx-auto">
      {/* Background Image */}
      <img src={bot.chatBackground} alt="Chat Background" className="absolute inset-0 w-full h-full object-cover z-0"/>
      <div className="absolute inset-0 bg-black/50 z-10"></div>
      
      {/* Content */}
      <div className="relative z-20 flex flex-col h-full text-white p-4">
        {/* Header */}
        <div className="flex items-center space-x-4 mb-4">
          <button onClick={onBack} className="p-2 bg-white/20 rounded-full hover:bg-white/40 transition-colors">
            <BackIcon />
          </button>
          <div className="flex items-center space-x-3">
              <img src={bot.photo} alt={bot.name} className="w-12 h-12 rounded-full object-cover border-2 border-white/50" />
              <div>
                  <h2 className="text-xl font-bold">{bot.name}</h2>
                  <p className="text-xs opacity-80">{bot.description}</p>
              </div>
          </div>
        </div>

        {/* Chat Preview */}
        <div className="flex-1 flex flex-col justify-end space-y-3 overflow-y-auto custom-scrollbar">
            <div className="font-bold text-center text-sm uppercase opacity-60 my-4">Scenario Preview</div>
            
            {/* Bot Message */}
            <div className="flex justify-start">
                <div className="max-w-xs bg-white/20 backdrop-blur-md p-3 rounded-2xl rounded-bl-lg">
                    <p className="text-sm">Hey there! Ready to explore the story of the '{bot.storyIdea}'? It's going to be an adventure.</p>
                </div>
            </div>
            
            {/* User Message */}
            <div className="flex justify-end">
                <div className="max-w-xs bg-pink-500/80 backdrop-blur-md p-3 rounded-2xl rounded-br-lg">
                    <p className="text-sm">I'm ready! Tell me more.</p>
                </div>
            </div>
             {/* Bot Message */}
            <div className="flex justify-start">
                <div className="max-w-xs bg-white/20 backdrop-blur-md p-3 rounded-2xl rounded-bl-lg">
                    <p className="text-sm">Excellent! It all began with a whisper among the stars...</p>
                </div>
            </div>
        </div>

        {/* Dummy Input */}
        <div className="mt-4 flex items-center p-2 bg-white/10 rounded-full">
            <input type="text" placeholder="Start a chat..." readOnly className="flex-1 bg-transparent text-white placeholder-white/60 focus:outline-none px-3" />
            <button className="p-2 bg-pink-500 rounded-full">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
                </svg>
            </button>
        </div>
      </div>
    </div>
  );
};

export default BotDetailPage;
