/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useAppStore } from './store';
import { Splash } from './screens/Splash';
import { ProfileSelect } from './screens/ProfileSelect';
import { Home } from './screens/Home';
import { AlphabetLearning } from './screens/AlphabetLearning';
import { MathGame } from './screens/MathGame';
import { ParentGateway } from './screens/ParentGateway';
import { ParentDashboard } from './screens/ParentDashboard';
import { AnimatePresence, motion } from 'motion/react';

import { EnglishMenu } from './screens/EnglishMenu';
import { HindiMenu } from './screens/HindiMenu';
import { HindiLearning } from './screens/HindiLearning';
import { MathMenu } from './screens/MathMenu';
import { MathLearning } from './screens/MathLearning';

export default function App() {
  const currentScreen = useAppStore(state => state.currentScreen);

  const renderScreen = () => {
    switch (currentScreen) {
      case 'splash': return <Splash key="splash" />;
      case 'profile': return <ProfileSelect key="profile" />;
      case 'home': return <Home key="home" />;
      case 'english_menu': return <EnglishMenu key="english_menu" />;
      case 'english': return <AlphabetLearning key="english" />;
      case 'hindi_menu': return <HindiMenu key="hindi_menu" />;
      case 'hindi': return <HindiLearning key="hindi" />;
      case 'math_menu': return <MathMenu key="math_menu" />;
      case 'math': return <MathLearning key="math" />;
      case 'parent_gateway': return <ParentGateway key="parent_gateway" />;
      case 'parent_dashboard': return <ParentDashboard key="parent_dashboard" />;
      default: return <Home key="home" />;
    }
  };

  return (
    <div className="fixed inset-0 w-screen h-screen bg-white overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentScreen}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="w-full h-full"
        >
          {renderScreen()}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

