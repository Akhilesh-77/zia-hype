import React from 'react';
import { Bot } from '../types';
import BotCard from './BotCard';

interface HomePageProps {
  bots: Bot[];
  onSelectBot: (bot: Bot) => void;
  onEditBot: (bot: Bot) => void;
  onDeleteBot: (botId: string) => void;
}

const HomePage: React.FC<HomePageProps> = ({ bots, onSelectBot, onEditBot, onDeleteBot }) => {
  // Duplicate bots for a seamless loop effect
  const displayedBots = bots.length > 0 ? [...bots, ...bots] : [];

  return (
    <div className="h-full w-full overflow-hidden">
      <div className="flex flex-col h-full">
        <h2 className="text-3xl font-bold text-center px-4 mb-4">Featured Bots</h2>
         {bots.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center px-4">
            <p className="text-lg">No bots created yet!</p>
            <p className="text-sm opacity-70 mt-2">Go to the 'Create' tab to design your first character.</p>
          </div>
        ) : (
          <>
            <div className="relative w-full flex-1 overflow-x-auto group custom-scrollbar">
              <div className="flex w-max group-hover:[animation-play-state:paused] animate-scroll">
                {displayedBots.map((bot, index) => (
                  <div key={`${bot.id}-${index}`} className="flex-shrink-0 w-72 md:w-80 mx-4">
                    <BotCard 
                      bot={bot}
                      onSelect={() => onSelectBot(bot)}
                      onEdit={() => onEditBot(bot)}
                      onDelete={() => onDeleteBot(bot.id)}
                    />
                  </div>
                ))}
              </div>
            </div>
            <p className="text-center text-sm opacity-70 mt-4 px-4 pb-4">
              Tap a card for a scenario preview.
            </p>
          </>
        )}
      </div>
    </div>
  );
};

export default HomePage;